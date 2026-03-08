"""
Indian Stock Analysis — Python FastAPI Microservice
Fetches live data from Yahoo Finance using yfinance (.NS suffix for NSE stocks).
Run: uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import yfinance as yf
import pandas as pd
from typing import Optional, List
import json
import time
import threading

from nse_symbols import NSE_STOCKS, NSE_SYMBOL_MAP, get_yf_ticker, SECTORS

app = FastAPI(title="Indian Stock Analysis API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001",
                   "http://localhost:4000", "http://localhost:8080"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── In-memory cache ─────────────────────────────────────────────────────────

_cache: dict = {}          # key → {"data": ..., "ts": float}
_cache_lock = threading.Lock()
CACHE_TTL = 900            # 15 minutes

def cache_get(key: str):
    with _cache_lock:
        entry = _cache.get(key)
        if entry and (time.time() - entry["ts"]) < CACHE_TTL:
            return entry["data"]
    return None

def cache_set(key: str, data):
    with _cache_lock:
        _cache[key] = {"data": data, "ts": time.time()}

def cache_invalidate(key: str):
    with _cache_lock:
        _cache.pop(key, None)


# ─── Helpers ──────────────────────────────────────────────────────────────────

def safe_float(val, default=0.0) -> float:
    try:
        if val is None or (isinstance(val, float) and pd.isna(val)):
            return default
        return float(val)
    except Exception:
        return default


def safe_int(val, default=0) -> int:
    try:
        return int(val) if val is not None else default
    except Exception:
        return default


# ─── Endpoints ────────────────────────────────────────────────────────────────

@app.get("/health")
def health():
    return {
        "status": "ok",
        "service": "indian-stock-analysis",
        "total_stocks": len(NSE_STOCKS),
        "sectors": SECTORS,
        "cache_size": len(_cache),
    }


@app.get("/stocks/list")
def get_stocks_list(
    sector: str = Query("all", description="Filter by sector or 'all'"),
    cap: str = Query("all", description="Filter by cap (Large/Mid/Small/Micro) or 'all'"),
    q: str = Query("", description="Search query on symbol or name"),
):
    """Return all NSE stocks with metadata (no live prices)."""
    stocks = NSE_STOCKS
    if sector != "all":
        stocks = [s for s in stocks if s["sector"].lower() == sector.lower()]
    if cap != "all":
        stocks = [s for s in stocks if s["cap"].lower() == cap.lower()]
    if q:
        q_low = q.lower()
        stocks = [s for s in stocks if q_low in s["symbol"].lower() or q_low in s["name"].lower()]
    return {"stocks": stocks, "total": len(stocks), "sectors": SECTORS}


class BatchRequest(BaseModel):
    symbols: List[str]


@app.post("/stocks/prices")
def get_batch_prices(req: BatchRequest):
    """Batch fetch current prices for up to 100 symbols at once using yfinance.download."""
    symbols = [s.upper() for s in req.symbols[:100]]

    # Check cache
    cached_results = {}
    missing = []
    for sym in symbols:
        cached = cache_get(f"price:{sym}")
        if cached is not None:
            cached_results[sym] = cached
        else:
            missing.append(sym)

    if not missing:
        return {"prices": list(cached_results.values())}

    # Batch download for missing symbols
    ns_tickers = [get_yf_ticker(s) for s in missing]
    results = dict(cached_results)

    try:
        if len(missing) == 1:
            sym = missing[0]
            t = yf.Ticker(get_yf_ticker(sym))
            info = t.info
            hist = t.history(period="2d")
            price = safe_float(info.get("currentPrice") or info.get("regularMarketPrice"))
            if not price and not hist.empty:
                price = safe_float(hist["Close"].iloc[-1])
            prev_close = safe_float(hist["Close"].iloc[-2]) if len(hist) >= 2 else price
            chg_pct = round((price - prev_close) / prev_close * 100, 2) if prev_close else 0
            entry = {
                "symbol": sym,
                "name": NSE_SYMBOL_MAP.get(sym, {}).get("name", sym),
                "sector": NSE_SYMBOL_MAP.get(sym, {}).get("sector", ""),
                "cap": NSE_SYMBOL_MAP.get(sym, {}).get("cap", ""),
                "currentPrice": round(price, 2),
                "prevClose": round(prev_close, 2),
                "changePct": chg_pct,
                "marketCap": round(safe_float(info.get("marketCap", 0)) / 1e7, 0),
                "peRatio": round(safe_float(info.get("trailingPE", 0)), 2),
                "pbRatio": round(safe_float(info.get("priceToBook", 0)), 2),
                "roe": round(safe_float(info.get("returnOnEquity", 0)) * 100, 1),
                "debtToEquity": round(safe_float(info.get("debtToEquity", 0)) / 100, 2),
                "revenueGrowthYoY": round(safe_float(info.get("revenueGrowth", 0)) * 100, 1),
                "52wHigh": round(safe_float(info.get("fiftyTwoWeekHigh", 0)), 2),
                "52wLow": round(safe_float(info.get("fiftyTwoWeekLow", 0)), 2),
            }
            cache_set(f"price:{sym}", entry)
            results[sym] = entry
        else:
            # Multi-ticker batch download
            tickers_str = " ".join(ns_tickers)
            data = yf.download(tickers_str, period="5d", group_by="ticker", threads=True, progress=False)

            for sym, ns_sym in zip(missing, ns_tickers):
                try:
                    if len(missing) == 1:
                        closes = data["Close"]
                    else:
                        closes = data[ns_sym]["Close"] if ns_sym in data else pd.Series()

                    closes = closes.dropna()
                    price = float(closes.iloc[-1]) if not closes.empty else 0.0
                    prev_close = float(closes.iloc[-2]) if len(closes) >= 2 else price
                    chg_pct = round((price - prev_close) / prev_close * 100, 2) if prev_close else 0

                    entry = {
                        "symbol": sym,
                        "name": NSE_SYMBOL_MAP.get(sym, {}).get("name", sym),
                        "sector": NSE_SYMBOL_MAP.get(sym, {}).get("sector", ""),
                        "cap": NSE_SYMBOL_MAP.get(sym, {}).get("cap", ""),
                        "currentPrice": round(price, 2),
                        "prevClose": round(prev_close, 2),
                        "changePct": chg_pct,
                        "marketCap": 0,
                        "peRatio": 0,
                        "pbRatio": 0,
                        "roe": 0,
                        "debtToEquity": 0,
                        "revenueGrowthYoY": 0,
                        "52wHigh": 0,
                        "52wLow": 0,
                    }
                    cache_set(f"price:{sym}", entry)
                    results[sym] = entry
                except Exception:
                    results[sym] = {
                        "symbol": sym,
                        "name": NSE_SYMBOL_MAP.get(sym, {}).get("name", sym),
                        "currentPrice": 0, "changePct": 0,
                    }
    except Exception as e:
        for sym in missing:
            results[sym] = {"symbol": sym, "currentPrice": 0, "changePct": 0, "error": str(e)}

    return {"prices": list(results.values())}


@app.get("/market/top")
def get_market_top(
    limit: int = Query(50, le=100),
    sector: str = Query("all"),
    page: int = Query(1, ge=1),
):
    """Return top stocks from NSE list with basic live price data."""
    cache_key = f"market:top:{sector}:{page}:{limit}"
    cached = cache_get(cache_key)
    if cached:
        return cached

    stocks = NSE_STOCKS if sector == "all" else [s for s in NSE_STOCKS if s["sector"].lower() == sector.lower()]

    # Paginate
    total = len(stocks)
    start = (page - 1) * limit
    end = start + limit
    page_stocks = stocks[start:end]
    symbols = [s["symbol"] for s in page_stocks]

    # Batch fetch prices
    req = BatchRequest(symbols=symbols)
    price_resp = get_batch_prices(req)
    price_map = {p["symbol"]: p for p in price_resp["prices"]}

    results = []
    for stock in page_stocks:
        sym = stock["symbol"]
        price_info = price_map.get(sym, {})
        results.append({**stock, **price_info})

    response = {
        "stocks": results,
        "total": total,
        "page": page,
        "totalPages": (total + limit - 1) // limit,
        "limit": limit,
        "sector": sector,
    }
    cache_set(cache_key, response)
    return response


@app.get("/stock/{symbol}")
def get_stock(symbol: str):
    """Full stock data including 5Y financials, ratios, balance sheet."""
    sym = symbol.upper()
    cache_key = f"stock:{sym}"
    cached = cache_get(cache_key)
    if cached:
        return cached

    ticker_sym = get_yf_ticker(sym)
    try:
        t = yf.Ticker(ticker_sym)
        info = t.info

        hist = t.history(period="1y")
        current_price = safe_float(info.get("currentPrice") or info.get("regularMarketPrice"))
        price_1y_ago = safe_float(hist["Close"].iloc[0]) if not hist.empty else current_price * 0.9

        inc = t.financials
        cf = t.cashflow
        bs = t.balance_sheet

        years, revenue, net_profit, ebitda, ebitda_margin = [], [], [], [], []

        if inc is not None and not inc.empty:
            for col in sorted(inc.columns, reverse=True)[:5]:
                yr = str(col.year)
                rev = safe_float(inc.loc["Total Revenue", col] if "Total Revenue" in inc.index else 0) / 1e7
                np_ = safe_float(inc.loc["Net Income", col] if "Net Income" in inc.index else 0) / 1e7
                ebit = safe_float(inc.loc["EBIT", col] if "EBIT" in inc.index else 0) / 1e7
                dep = 0.0
                if cf is not None and "Depreciation Amortization Depletion" in cf.index and col in cf.columns:
                    dep = safe_float(cf.loc["Depreciation Amortization Depletion", col]) / 1e7
                ebitda_val = ebit + dep
                years.insert(0, f"FY{yr[-2:]}")
                revenue.insert(0, round(rev, 0))
                net_profit.insert(0, round(np_, 0))
                ebitda.insert(0, round(ebitda_val, 0))
                ebitda_margin.insert(0, round((ebitda_val / rev * 100) if rev else 0, 1))

        roe = safe_float(info.get("returnOnEquity", 0)) * 100
        market_cap = safe_float(info.get("marketCap", 0)) / 1e7
        pe = safe_float(info.get("trailingPE", 0))
        pb = safe_float(info.get("priceToBook", 0))
        debt_eq = safe_float(info.get("debtToEquity", 0)) / 100
        curr_ratio = safe_float(info.get("currentRatio", 0))
        op_margin = safe_float(info.get("operatingMargins", 0)) * 100
        profit_margin = safe_float(info.get("profitMargins", 0)) * 100
        rev_growth = safe_float(info.get("revenueGrowth", 0)) * 100

        total_debt = cash = total_assets = total_equity = 0.0
        if bs is not None and not bs.empty:
            latest = bs.columns[0]
            total_debt = safe_float(bs.loc["Total Debt", latest] if "Total Debt" in bs.index else 0) / 1e7
            cash = safe_float(bs.loc["Cash And Cash Equivalents", latest] if "Cash And Cash Equivalents" in bs.index else 0) / 1e7
            total_assets = safe_float(bs.loc["Total Assets", latest] if "Total Assets" in bs.index else 0) / 1e7
            total_equity = safe_float(bs.loc["Stockholders Equity", latest] if "Stockholders Equity" in bs.index else 0) / 1e7

        op_cf = free_cf = 0.0
        if cf is not None and not cf.empty:
            latest_cf = cf.columns[0]
            op_cf = safe_float(cf.loc["Operating Cash Flow", latest_cf] if "Operating Cash Flow" in cf.index else 0) / 1e7
            free_cf = safe_float(cf.loc["Free Cash Flow", latest_cf] if "Free Cash Flow" in cf.index else 0) / 1e7

        cagr5 = 0.0
        if len(revenue) >= 2 and revenue[0] > 0:
            n = len(revenue) - 1
            cagr5 = round(((revenue[-1] / revenue[0]) ** (1 / n) - 1) * 100, 1) if n > 0 else 0

        # 52-week data
        w52_high = safe_float(info.get("fiftyTwoWeekHigh", 0))
        w52_low = safe_float(info.get("fiftyTwoWeekLow", 0))
        volume = safe_int(info.get("averageVolume", 0))

        result = {
            "symbol": sym,
            "name": info.get("longName") or info.get("shortName") or sym,
            "sector": info.get("sector") or NSE_SYMBOL_MAP.get(sym, {}).get("sector", "Unknown"),
            "industry": info.get("industry") or "Unknown",
            "exchange": "NSE",
            "currentPrice": round(current_price, 2),
            "priceOneYearAgo": round(price_1y_ago, 2),
            "oneYearReturn": round((current_price - price_1y_ago) / price_1y_ago * 100, 2) if price_1y_ago else 0,
            "marketCap": round(market_cap, 0),
            "peRatio": round(pe, 2),
            "sectorPE": 0,
            "promoterHolding": 0,
            "description": info.get("longBusinessSummary") or "",
            "w52High": round(w52_high, 2),
            "w52Low": round(w52_low, 2),
            "avgVolume": volume,
            "financials": {
                "years": years,
                "revenue": revenue,
                "netProfit": net_profit,
                "ebitda": ebitda,
                "ebitdaMargin": ebitda_margin,
                "roe": [],
                "roce": [],
            },
            "ratios": {
                "roe": round(roe, 1),
                "roce": 0,
                "operatingMargin": round(op_margin, 1),
                "netProfitMargin": round(profit_margin, 1),
                "debtToEquity": round(debt_eq, 2),
                "interestCoverage": 0,
                "currentRatio": round(curr_ratio, 2),
                "peg": safe_float(info.get("pegRatio", 0)),
                "evEbitda": safe_float(info.get("enterpriseToEbitda", 0)),
                "pbRatio": round(pb, 2),
            },
            "balanceSheet": {
                "totalDebt": round(total_debt, 0),
                "cashEquivalents": round(cash, 0),
                "totalAssets": round(total_assets, 0),
                "totalEquity": round(total_equity, 0),
                "operatingCashFlow": round(op_cf, 0),
                "freeCashFlow": round(free_cf, 0),
                "workingCapital": round(total_assets - total_debt, 0),
            },
            "revenueGrowthYoY": round(rev_growth, 1),
            "profitGrowthYoY": 0,
            "revenueCAGR5Y": cagr5,
            "competitors": [],
            "valuation": {
                "pe": round(pe, 2),
                "sectorPE": 0,
                "evEbitda": safe_float(info.get("enterpriseToEbitda", 0)),
                "peg": safe_float(info.get("pegRatio", 0)),
                "dcfValue": 0,
                "fairValueLow": 0,
                "fairValueHigh": 0,
            },
            "risks": {"regulatory": "", "debt": "", "competitive": "", "management": ""},
            "growthDrivers": [],
            "longTermOutlook": "",
            "replacementStocks": [],
        }
        cache_set(cache_key, result)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/search")
def search_stocks(q: str = ""):
    """Search stocks by symbol or name across all 500+ NSE stocks."""
    if not q or len(q) < 1:
        return []
    q_lower = q.lower()
    results = [
        {"symbol": s["symbol"], "name": s["name"], "sector": s["sector"], "cap": s["cap"]}
        for s in NSE_STOCKS
        if q_lower in s["symbol"].lower() or q_lower in s["name"].lower()
    ]
    return results[:15]


@app.get("/price/{symbol}")
def get_price(symbol: str):
    """Lightweight — just current price and 1Y return."""
    sym = symbol.upper()
    cache_key = f"price:{sym}"
    cached = cache_get(cache_key)
    if cached:
        return cached

    ticker_sym = get_yf_ticker(sym)
    try:
        t = yf.Ticker(ticker_sym)
        info = t.info
        hist = t.history(period="1y")
        current = safe_float(info.get("currentPrice") or info.get("regularMarketPrice"))
        price_1y = safe_float(hist["Close"].iloc[0]) if not hist.empty else current
        w52_high = safe_float(info.get("fiftyTwoWeekHigh", 0))
        w52_low = safe_float(info.get("fiftyTwoWeekLow", 0))
        result = {
            "symbol": sym,
            "name": info.get("longName") or info.get("shortName") or sym,
            "currentPrice": round(current, 2),
            "priceOneYearAgo": round(price_1y, 2),
            "oneYearReturn": round((current - price_1y) / price_1y * 100, 2) if price_1y else 0,
            "w52High": round(w52_high, 2),
            "w52Low": round(w52_low, 2),
            "marketCap": round(safe_float(info.get("marketCap", 0)) / 1e7, 0),
            "peRatio": round(safe_float(info.get("trailingPE", 0)), 2),
        }
        cache_set(cache_key, result)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/sectors")
def get_sectors():
    """Return all available sectors with stock counts."""
    sector_counts: dict = {}
    for s in NSE_STOCKS:
        sector_counts[s["sector"]] = sector_counts.get(s["sector"], 0) + 1
    return [{"sector": k, "count": v} for k, v in sorted(sector_counts.items())]


@app.delete("/cache")
def clear_cache():
    """Clear all cached data (forces fresh yfinance fetch)."""
    with _cache_lock:
        _cache.clear()
    return {"status": "cache cleared"}
