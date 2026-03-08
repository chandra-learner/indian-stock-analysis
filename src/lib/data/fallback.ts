import type { StockData, StockSummary } from '@/types/stock'
import { EXTENDED_STOCKS, SECTOR_PE_MAP } from './nse_stocks'

// ─── Full stock data (7 key stocks — complete analysis) ─────────────────────

export const FULL_STOCKS: Record<string, StockData> = {
  TCS: {
    symbol: 'TCS', name: 'Tata Consultancy Services', sector: 'IT',
    industry: 'IT Services & Consulting', exchange: 'NSE',
    currentPrice: 3842, priceOneYearAgo: 3308, marketCap: 1391000,
    peRatio: 30.2, sectorPE: 26.5, promoterHolding: 71.77,
    description: 'Tata Consultancy Services Limited is an Indian multinational IT services and consulting company headquartered in Mumbai. It is a part of the Tata Group and operates in 46 countries, serving clients in BFSI, retail, manufacturing, and telecom verticals. TCS is the largest IT employer in India with 600,000+ employees.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [156949, 164177, 191754, 225458, 240893],
      netProfit: [32340, 33388, 38327, 42147, 46099],
      ebitda: [42567, 45123, 52341, 59876, 64123],
      ebitdaMargin: [27.1, 27.5, 27.3, 26.6, 26.6],
      roe: [43.2, 41.1, 44.3, 47.2, 51.7],
      roce: [52.1, 50.3, 54.8, 58.1, 61.4],
    },
    ratios: { roe: 51.7, roce: 61.4, operatingMargin: 26.6, netProfitMargin: 19.1,
      debtToEquity: 0.0, interestCoverage: 89.2, currentRatio: 2.8, peg: 3.8, evEbitda: 22.1, pbRatio: 14.2 },
    balanceSheet: { totalDebt: 1234, cashEquivalents: 58492, totalAssets: 148234,
      totalEquity: 88931, operatingCashFlow: 48123, freeCashFlow: 44521, workingCapital: 52341 },
    competitors: [
      { symbol: 'INFY', name: 'Infosys', revenue: 153670, marketCap: 636000, pe: 25.1, roe: 32.1, debtToEquity: 0.1 },
      { symbol: 'WIPRO', name: 'Wipro', revenue: 89058, marketCap: 251000, pe: 22.4, roe: 18.3, debtToEquity: 0.2 },
      { symbol: 'HCLTECH', name: 'HCL Technologies', revenue: 104057, marketCap: 432000, pe: 24.1, roe: 26.7, debtToEquity: 0.1 },
      { symbol: 'LTIM', name: 'LTIMindtree', revenue: 35517, marketCap: 145000, pe: 29.8, roe: 28.4, debtToEquity: 0.0 },
    ],
    revenueGrowthYoY: 6.8, profitGrowthYoY: 9.4, revenueCAGR5Y: 11.4,
    valuation: { pe: 30.2, sectorPE: 26.5, evEbitda: 22.1, peg: 3.8, dcfValue: 3650, fairValueLow: 3200, fairValueHigh: 4100 },
    risks: {
      regulatory: 'Medium — Subject to immigration policies in key markets (US/UK/EU). H-1B visa restrictions remain an ongoing risk.',
      debt: 'Low — Virtually debt-free with ₹58,492 Cr cash, providing exceptional financial flexibility for acquisitions and buybacks.',
      competitive: 'High — Faces pressure from Accenture, IBM, Indian peers, and AI-native startups disrupting traditional outsourcing models.',
      management: 'Low — Strong Tata Group governance with seasoned leadership. K Krithivasan brings deep client relationship expertise.',
    },
    growthDrivers: [
      'Generative AI adoption creating ₹15,000+ Cr incremental revenue opportunity across verticals',
      'Cloud migration services demand accelerating in BFSI and retail — TCV $10.2Bn in FY24',
      'BSNL 5G deal (₹15,000 Cr+) provides strong domestic revenue visibility',
      'Expansion into GCC advisory and setup services for global multinationals entering India',
      'TCS BaNCS and ignio platform adoption driving high-margin recurring revenue',
    ],
    longTermOutlook: 'TCS is well-positioned for the AI-driven digital transformation wave. Its deep BFSI domain expertise, proprietary platforms (ignio, TCS BaNCS), and massive talent pool create a durable competitive moat. Expect 10–12% revenue CAGR over 5–10 years as AI augments delivery and wallet share expands. Free cash flow generation remains exceptional, supporting continued capital return to shareholders via dividends and buybacks. A conservative 5Y price target of ₹5,500–6,500 assumes sustained earnings growth and modest re-rating.',
    replacementStocks: [
      { symbol: 'INFY', name: 'Infosys', reason: 'Better value at 25x PE with strong US banking exposure and aggressive buyback program' },
      { symbol: 'HCLTECH', name: 'HCL Technologies', reason: 'Faster revenue growth (15%+) and expanding Products & Platforms segment driving margin expansion' },
      { symbol: 'LTIM', name: 'LTIMindtree', reason: 'Higher growth trajectory with potential for significant re-rating as scale and margins improve' },
    ],
  },

  HDFCBANK: {
    symbol: 'HDFCBANK', name: 'HDFC Bank', sector: 'Banking',
    industry: 'Private Sector Bank', exchange: 'NSE',
    currentPrice: 1548, priceOneYearAgo: 1677, marketCap: 1178000,
    peRatio: 17.8, sectorPE: 13.2, promoterHolding: 0,
    description: 'HDFC Bank Limited is India\'s largest private sector bank by assets, offering a wide range of banking products and services including retail banking, wholesale banking, treasury operations, and credit cards. Post-merger with HDFC Ltd in July 2023, the bank significantly expanded its mortgage business and balance sheet size.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [128447, 136928, 158246, 192150, 248064],
      netProfit: [26257, 31117, 36961, 44109, 64062],
      ebitda: [58230, 67412, 78234, 94512, 128340],
      ebitdaMargin: [45.3, 49.2, 49.4, 49.2, 51.7],
      roe: [16.8, 17.4, 17.1, 17.8, 17.2],
      roce: [8.2, 8.6, 8.9, 9.2, 8.8],
    },
    ratios: { roe: 17.2, roce: 8.8, operatingMargin: 51.7, netProfitMargin: 25.8,
      debtToEquity: 7.2, interestCoverage: 4.1, currentRatio: 1.1, peg: 1.4, evEbitda: 12.8, pbRatio: 2.8 },
    balanceSheet: { totalDebt: 2145000, cashEquivalents: 289412, totalAssets: 3412000,
      totalEquity: 412000, operatingCashFlow: 98234, freeCashFlow: 87123, workingCapital: 145000 },
    competitors: [
      { symbol: 'ICICIBANK', name: 'ICICI Bank', revenue: 176456, marketCap: 812000, pe: 18.4, roe: 18.2, debtToEquity: 6.8 },
      { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', revenue: 87234, marketCap: 348000, pe: 19.8, roe: 14.7, debtToEquity: 5.9 },
      { symbol: 'SBIN', name: 'State Bank of India', revenue: 456234, marketCap: 712000, pe: 11.2, roe: 19.6, debtToEquity: 11.4 },
      { symbol: 'AXISBANK', name: 'Axis Bank', revenue: 124567, marketCap: 356000, pe: 15.2, roe: 17.8, debtToEquity: 7.1 },
    ],
    revenueGrowthYoY: 29.1, profitGrowthYoY: 45.2, revenueCAGR5Y: 18.1,
    valuation: { pe: 17.8, sectorPE: 13.2, evEbitda: 12.8, peg: 1.4, dcfValue: 1680, fairValueLow: 1450, fairValueHigh: 1850 },
    risks: {
      regulatory: 'Medium — RBI regulations on LCR norms post-HDFC merger may require higher liquidity buffers, compressing NIM in near term.',
      debt: 'Medium — High leverage inherent to banking; however, GNPA at 1.24% is best-in-class indicating superior asset quality.',
      competitive: 'Medium — Competition from ICICI Bank intensifying; Jio Financial Services entry could disrupt retail banking dynamics.',
      management: 'Low — Exceptional 30-year track record under Aditya Puri era, continued under Sashidhar Jagdishan with smooth transition.',
    },
    growthDrivers: [
      'Post-merger HDFC Ltd integration unlocking cross-selling of home loans to 90M+ customer base',
      'Rural and semi-urban expansion driving deposit growth in underbanked geographies',
      'Credit card market share at 27%+ — highest among Indian banks — generating fee-rich income',
      'Digital banking investments (Mobile Banking, PayZapp) reducing operating cost per transaction',
      'Merger synergies expected to drive 200+ bps NIM expansion over 3–4 years',
    ],
    longTermOutlook: 'HDFC Bank post-merger is a transformational story. With a balance sheet of ₹34L Cr, India\'s largest mortgage book, and a customer base of 90M+, the bank is uniquely positioned to benefit from India\'s credit upcycle. As merger integration completes and NIMs normalize upward, the stock could re-rate significantly. The 3–5 year earnings growth trajectory of 18–22% CAGR makes this a core portfolio holding for long-term investors targeting India\'s financialization theme.',
    replacementStocks: [
      { symbol: 'ICICIBANK', name: 'ICICI Bank', reason: 'Superior ROE (18.2% vs HDFC\'s 17.2%) at a similar valuation with faster loan book growth and digital-first strategy' },
      { symbol: 'KOTAKBANK', name: 'Kotak Mahindra Bank', reason: 'Premium franchise with strongest asset quality (GNPA 1.73%) and conservative lending practices' },
      { symbol: 'SBIN', name: 'State Bank of India', reason: 'Unmatched value at 1.6x book with improving ROE trajectory and massive CASA franchise' },
    ],
  },

  RELIANCE: {
    symbol: 'RELIANCE', name: 'Reliance Industries', sector: 'Energy',
    industry: 'Diversified — O&G, Retail, Telecom', exchange: 'NSE',
    currentPrice: 2876, priceOneYearAgo: 2478, marketCap: 1946000,
    peRatio: 26.4, sectorPE: 14.8, promoterHolding: 50.33,
    description: 'Reliance Industries Limited is India\'s largest company by revenue and market capitalisation. It operates across O&G exploration, refining & petrochemicals (Jamnagar — world\'s largest refinery complex), retail (Reliance Retail — India\'s largest retailer), and telecom (Jio — India\'s largest telco with 450M+ subscribers). The conglomerate is aggressively pivoting to new energy and digital services.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [659205, 486326, 721634, 876021, 900754],
      netProfit: [39354, 49128, 60705, 73670, 79020],
      ebitda: [94567, 107234, 141234, 162345, 178923],
      ebitdaMargin: [14.3, 22.1, 19.6, 18.5, 19.9],
      roe: [10.1, 11.2, 12.4, 14.2, 14.8],
      roce: [9.8, 10.4, 12.1, 13.8, 14.2],
    },
    ratios: { roe: 14.8, roce: 14.2, operatingMargin: 19.9, netProfitMargin: 8.8,
      debtToEquity: 0.38, interestCoverage: 7.8, currentRatio: 1.4, peg: 2.2, evEbitda: 15.4, pbRatio: 2.4 },
    balanceSheet: { totalDebt: 312456, cashEquivalents: 189234, totalAssets: 1645234,
      totalEquity: 823456, operatingCashFlow: 167234, freeCashFlow: 89123, workingCapital: 234567 },
    competitors: [
      { symbol: 'ONGC', name: 'ONGC', revenue: 654321, marketCap: 352000, pe: 8.2, roe: 14.1, debtToEquity: 0.22 },
      { symbol: 'NTPC', name: 'NTPC', revenue: 178234, marketCap: 382000, pe: 17.8, roe: 13.4, debtToEquity: 1.42 },
      { symbol: 'IOC', name: 'Indian Oil Corp', revenue: 876234, marketCap: 245000, pe: 7.4, roe: 17.2, debtToEquity: 0.68 },
      { symbol: 'BPCL', name: 'BPCL', revenue: 534234, marketCap: 142000, pe: 12.4, roe: 22.4, debtToEquity: 0.42 },
    ],
    revenueGrowthYoY: 2.8, profitGrowthYoY: 7.3, revenueCAGR5Y: 6.4,
    valuation: { pe: 26.4, sectorPE: 14.8, evEbitda: 15.4, peg: 2.2, dcfValue: 3100, fairValueLow: 2700, fairValueHigh: 3500 },
    risks: {
      regulatory: 'Medium — O&G sector subject to government pricing controls and windfall tax. Telecom spectrum auctions add periodic capex burden.',
      debt: 'Low-Medium — Net debt declining with strong cash generation. New Energy capex of ₹75,000 Cr over 3 years manageable given EBITDA.',
      competitive: 'Medium — Jio faces intensifying competition from Airtel; Reliance Retail competing with Amazon and Flipkart for organized retail.',
      management: 'Low — Mukesh Ambani\'s strategic vision has transformed Reliance multiple times. Succession planning with next-gen in leadership roles.',
    },
    growthDrivers: [
      'Jio 5G rollout completed — monetization through premium plans and enterprise IoT expected from FY25',
      'Reliance Retail targeting ₹10L Cr revenue by FY28 through store expansion and quick commerce',
      'New Energy business (solar, green hydrogen, batteries) — ₹75,000 Cr investment creating new $100Bn business',
      'Jio Financial Services NBFC and mutual fund launches opening massive financial services TAM',
      'O2C complex benefiting from record refining margins and petchem demand recovery',
    ],
    longTermOutlook: 'Reliance is executing one of the most ambitious business transformations globally — from an O&G company to a consumer technology and new energy conglomerate. Jio\'s 450M+ subscriber base, Retail\'s unmatched distribution, and New Energy investments position Reliance as a perpetual compounder. The Jio Financial Services spinoff and potential IPOs of retail and digital businesses could unlock significant value. 5-year earnings CAGR of 18–22% makes this India\'s closest equivalent to Berkshire Hathaway.',
    replacementStocks: [
      { symbol: 'NTPC', name: 'NTPC', reason: 'Pure-play green energy transition story with government backing, 3.3% dividend yield, and lower volatility' },
      { symbol: 'BPCL', name: 'BPCL', reason: 'Significant value unlocking potential with government divestment and strong refining + marketing margins' },
      { symbol: 'ONGC', name: 'ONGC', reason: 'Attractive at 8x PE with high dividend yield (4%+) and improving production outlook from KG-DWN-98/2 block' },
    ],
  },

  SUNPHARMA: {
    symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical Industries', sector: 'Pharma',
    industry: 'Pharmaceuticals', exchange: 'NSE',
    currentPrice: 1634, priceOneYearAgo: 1225, marketCap: 392000,
    peRatio: 42.1, sectorPE: 32.4, promoterHolding: 54.48,
    description: 'Sun Pharmaceutical Industries Limited is India\'s largest pharmaceutical company and the world\'s fourth-largest specialty generic pharma company. It markets ~2,000 products in India and internationally, with strong specialty focus in dermatology, ophthalmology, and oncology. The US remains its largest market with 41+ ANDAs pending approval.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [32860, 33067, 38549, 44378, 49591],
      netProfit: [3717, 4765, 6802, 8122, 9653],
      ebitda: [8734, 9856, 12341, 14234, 16789],
      ebitdaMargin: [26.6, 29.8, 32.0, 32.1, 33.9],
      roe: [11.2, 12.8, 15.7, 17.4, 19.2],
      roce: [14.1, 15.6, 18.2, 20.4, 22.7],
    },
    ratios: { roe: 19.2, roce: 22.7, operatingMargin: 33.9, netProfitMargin: 19.5,
      debtToEquity: 0.04, interestCoverage: 41.2, currentRatio: 2.4, peg: 2.8, evEbitda: 26.4, pbRatio: 7.2 },
    balanceSheet: { totalDebt: 1890, cashEquivalents: 14234, totalAssets: 78234,
      totalEquity: 52341, operatingCashFlow: 12456, freeCashFlow: 9876, workingCapital: 18234 },
    competitors: [
      { symbol: 'DRREDDY', name: 'Dr Reddy\'s Laboratories', revenue: 27648, marketCap: 112000, pe: 24.8, roe: 21.4, debtToEquity: 0.08 },
      { symbol: 'CIPLA', name: 'Cipla', revenue: 25234, marketCap: 118000, pe: 31.2, roe: 17.8, debtToEquity: 0.12 },
      { symbol: 'DIVISLAB', name: 'Divi\'s Laboratories', revenue: 8234, marketCap: 134000, pe: 56.8, roe: 22.4, debtToEquity: 0.01 },
    ],
    revenueGrowthYoY: 11.8, profitGrowthYoY: 18.9, revenueCAGR5Y: 8.6,
    valuation: { pe: 42.1, sectorPE: 32.4, evEbitda: 26.4, peg: 2.8, dcfValue: 1750, fairValueLow: 1450, fairValueHigh: 2000 },
    risks: {
      regulatory: 'High — US FDA compliance risk (warning letters/import alerts) historically impacted Sun Pharma. Ongoing USFDA inspections at Halol and Mohali plants.',
      debt: 'Low — Near debt-free with strong cash generation. D/E of 0.04 gives significant headroom for R&D and acquisitions.',
      competitive: 'Medium — Specialty pharma pivot faces execution risk against established global players. US generics pricing erosion at 8–10% annually.',
      management: 'Medium — Dilip Shanghvi\'s promoter-driven leadership with proven track record, but Ranbaxy integration complexity was a 5-year headwind.',
    },
    growthDrivers: [
      'Specialty US pipeline (Ilumya, Cequa, Odomzo) scaling toward $1Bn US specialty revenue target',
      'Dermatology leadership in India — 9% market share with 10,000+ MR field force',
      'Emerging markets expansion in Africa and CIS countries adding $400M+ revenue',
      'Biosimilar pipeline development — Adalimumab, Ustekinumab targeting European markets',
      'India chronic therapy focus (ophthalmology, oncology) driving premium pricing',
    ],
    longTermOutlook: 'Sun Pharma\'s transformation from a pure generics company to a specialty pharma powerhouse is well underway. With 3 global specialty brands (Ilumya, Cequa, Winlevi) scaling rapidly and a robust US pipeline, the company can sustain 15% earnings CAGR over 5 years. India business remains the most profitable with 14%+ revenue growth. The resolution of USFDA issues would be a significant re-rating catalyst. Fair value of ₹2,000–2,200 achievable in 2-3 years.',
    replacementStocks: [
      { symbol: 'DRREDDY', name: 'Dr Reddy\'s', reason: 'Better value (24x PE vs Sun\'s 42x) with strong US complex generics pipeline and branded Russia business' },
      { symbol: 'CIPLA', name: 'Cipla', reason: 'Accelerating US specialty business (Advair generic) with strong branded India franchise at reasonable valuation' },
      { symbol: 'DIVISLAB', name: 'Divi\'s Laboratories', reason: 'Premium API manufacturer benefiting from China+1 trend with unmatched quality track record' },
    ],
  },

  HINDUNILVR: {
    symbol: 'HINDUNILVR', name: 'Hindustan Unilever', sector: 'FMCG',
    industry: 'FMCG — Personal Care & Home Care', exchange: 'NSE',
    currentPrice: 2412, priceOneYearAgo: 2641, marketCap: 566000,
    peRatio: 54.8, sectorPE: 48.2, promoterHolding: 61.9,
    description: 'Hindustan Unilever Limited is India\'s largest FMCG company with 50+ brands across beauty & personal care, home care, and food & refreshments. Brands include Surf Excel, Lux, Dove, Pepsodent, Knorr, Kwality Wall\'s, and Horlicks. It reaches 9M+ retail outlets and 700M+ consumers across India.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [39783, 45996, 52144, 60580, 62237],
      netProfit: [6756, 7177, 8818, 10143, 10277],
      ebitda: [9856, 11234, 13456, 15234, 15678],
      ebitdaMargin: [24.8, 24.4, 25.8, 25.1, 25.2],
      roe: [83.1, 79.2, 93.2, 101.4, 97.8],
      roce: [98.4, 91.2, 104.2, 112.1, 108.4],
    },
    ratios: { roe: 97.8, roce: 108.4, operatingMargin: 25.2, netProfitMargin: 16.5,
      debtToEquity: 0.02, interestCoverage: 112.4, currentRatio: 1.4, peg: 4.2, evEbitda: 38.4, pbRatio: 48.2 },
    balanceSheet: { totalDebt: 512, cashEquivalents: 2341, totalAssets: 17234,
      totalEquity: 8234, operatingCashFlow: 9876, freeCashFlow: 8934, workingCapital: 1234 },
    competitors: [
      { symbol: 'NESTLEIND', name: 'Nestle India', revenue: 18234, marketCap: 234000, pe: 74.2, roe: 112.4, debtToEquity: 0.01 },
      { symbol: 'DABUR', name: 'Dabur India', revenue: 12234, marketCap: 98000, pe: 48.2, roe: 24.8, debtToEquity: 0.18 },
      { symbol: 'MARICO', name: 'Marico', revenue: 9456, marketCap: 72000, pe: 52.4, roe: 38.4, debtToEquity: 0.04 },
      { symbol: 'BRITANNIA', name: 'Britannia Industries', revenue: 16234, marketCap: 112000, pe: 48.8, roe: 84.2, debtToEquity: 0.28 },
    ],
    revenueGrowthYoY: 2.7, profitGrowthYoY: 1.3, revenueCAGR5Y: 11.4,
    valuation: { pe: 54.8, sectorPE: 48.2, evEbitda: 38.4, peg: 4.2, dcfValue: 2200, fairValueLow: 1900, fairValueHigh: 2600 },
    risks: {
      regulatory: 'Low — Well-established regulatory relationships; however, any GST structure changes to FMCG categories could impact margins.',
      debt: 'Low — Near debt-free with consistent FCF generation; business model generates cash requiring minimal reinvestment.',
      competitive: 'Medium — Rising competition from D2C brands (Mamaearth, WOW, The Derma Co) in personal care; regional players in foods.',
      management: 'Low — Unilever global parentage with strong governance. Rohit Jawa era focused on premiumization and rural distribution.',
    },
    growthDrivers: [
      'Premiumization strategy — Beauty & Personal Care premium portfolio growing 2x faster than mass segment',
      'Rural recovery driving volume growth as inflation eases and NREGA spending increases',
      'Horlicks and Boost HFD brands — market leader in Health Food Drinks with expansion into nutrition',
      'Direct-to-consumer and e-commerce channel now at 15% of revenue and growing at 25%',
      'Price hikes normalizing after commodity headwinds — margin expansion of 100–150 bps expected in FY25',
    ],
    longTermOutlook: 'HUL remains the quintessential defensive compounder for India\'s consumption story. As India\'s per capita income grows toward $4,000, FMCG premiumization will be the primary driver. HUL\'s brands, distribution reach to 700M consumers, and Unilever\'s global R&D pipeline make it virtually irreplaceable. However, at 55x PE, returns over 3 years may be muted unless volume growth re-accelerates above 6%. Long-term 10-year investors can expect 12–14% CAGR including dividends.',
    replacementStocks: [
      { symbol: 'NESTLEIND', name: 'Nestle India', reason: 'Premium pricing power with Maggi, KitKat at high ROCE (112%) — better earnings quality even at higher PE' },
      { symbol: 'MARICO', name: 'Marico', reason: 'Faster international business growth and higher ROE at more attractive valuation for patient investors' },
      { symbol: 'DABUR', name: 'Dabur India', reason: 'Ayurvedic healthcare tailwind + rural distribution strength at half HUL\'s PE with improving margin trajectory' },
    ],
  },

  MARUTI: {
    symbol: 'MARUTI', name: 'Maruti Suzuki India', sector: 'Auto',
    industry: 'Passenger Vehicles', exchange: 'NSE',
    currentPrice: 10812, priceOneYearAgo: 9764, marketCap: 336000,
    peRatio: 26.1, sectorPE: 22.4, promoterHolding: 58.19,
    description: 'Maruti Suzuki India Limited is India\'s largest passenger vehicle manufacturer with 42%+ market share. A Suzuki Motor Corporation subsidiary, it operates 2 manufacturing plants in Haryana and a new facility in Gujarat. Popular models include Alto, Swift, Baleno, Brezza, Ertiga, and the premium Fronx and Jimny. Expanding into SUV segment to defend market share.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [75611, 71536, 88330, 117571, 141218],
      netProfit: [5649, 4229, 3881, 8211, 13488],
      ebitda: [9234, 7234, 7891, 12345, 18234],
      ebitdaMargin: [12.2, 10.1, 8.9, 10.5, 12.9],
      roe: [14.1, 9.8, 8.6, 15.8, 22.4],
      roce: [18.4, 12.1, 10.4, 19.8, 28.2],
    },
    ratios: { roe: 22.4, roce: 28.2, operatingMargin: 12.9, netProfitMargin: 9.6,
      debtToEquity: 0.0, interestCoverage: 56.4, currentRatio: 1.6, peg: 1.8, evEbitda: 18.4, pbRatio: 5.2 },
    balanceSheet: { totalDebt: 234, cashEquivalents: 47234, totalAssets: 78234,
      totalEquity: 64234, operatingCashFlow: 14234, freeCashFlow: 9876, workingCapital: 12345 },
    competitors: [
      { symbol: 'TATAMOTORS', name: 'Tata Motors', revenue: 437927, marketCap: 312000, pe: 8.4, roe: 28.4, debtToEquity: 1.48 },
      { symbol: 'M&M', name: 'Mahindra & Mahindra', revenue: 144124, marketCap: 286000, pe: 24.2, roe: 18.8, debtToEquity: 0.04 },
      { symbol: 'HYUNDAI', name: 'Hyundai Motor India', revenue: 71302, marketCap: 192000, pe: 26.8, roe: 34.2, debtToEquity: 0.08 },
    ],
    revenueGrowthYoY: 20.1, profitGrowthYoY: 64.3, revenueCAGR5Y: 13.4,
    valuation: { pe: 26.1, sectorPE: 22.4, evEbitda: 18.4, peg: 1.8, dcfValue: 12200, fairValueLow: 10500, fairValueHigh: 13500 },
    risks: {
      regulatory: 'Medium — CAFE (Corporate Average Fuel Economy) norms Phase 2 require accelerated EV investments or fleet electrification.',
      debt: 'Low — Zero debt with ₹47,234 Cr cash pile enabling aggressive capex for Gujarat plant Phase 2 and EV development.',
      competitive: 'High — Tata Motors\' EV leadership (Nexon EV, Punch EV) and Hyundai\'s premium portfolio threatening Maruti\'s SUV ambitions.',
      management: 'Low — Hisashi Takeuchi-led management with strong Suzuki backing; consistent execution and dealer network of 4,000+ touchpoints.',
    },
    growthDrivers: [
      'SUV portfolio expansion — Fronx, Jimny, Grand Vitara driving ASP upgrade from ₹6.5L to ₹9.2L',
      'New Gujarat plant Phase 2 adding 2.5L units capacity to meet record order backlog',
      'Export market growth — targeting 700K units/year by FY26 to Middle East, Africa, Latin America',
      'CNG vehicle leadership (45% market share) as natural transition to alternative fuel before EVs',
      'After-market business (True Value, Nexa) contributing high-margin ancillary revenue',
    ],
    longTermOutlook: 'Maruti is navigating the most disruptive period in its history — the EV transition. While it is currently behind in pure EVs, its Toyota partnership for hybrid technology provides a viable bridge strategy. The launch of e-Vitara and electric Alto in FY26 could recapture lost ground. With 42% market share, unmatched dealer network, and cost structure advantages through Suzuki\'s global sourcing, Maruti remains the most durable auto franchise in India. 5-year EPS CAGR of 15–18% expected as SUV mix and export volume scale.',
    replacementStocks: [
      { symbol: 'M&M', name: 'Mahindra & Mahindra', reason: 'EV-first strategy with Scorpio-N/XUV400 momentum and tractor business providing diversification — better positioned for transition' },
      { symbol: 'TATAMOTORS', name: 'Tata Motors', reason: 'JLR EV turnaround story + India EV leadership — massive re-rating potential as JLR debt reduces' },
      { symbol: 'BAJAJ-AUTO', name: 'Bajaj Auto', reason: 'Chetak EV scaling + CNG motorcycle leadership and Nigeria export growth providing strong near-term earnings visibility' },
    ],
  },

  BAJFINANCE: {
    symbol: 'BAJFINANCE', name: 'Bajaj Finance', sector: 'Finance',
    industry: 'NBFC — Consumer Lending', exchange: 'NSE',
    currentPrice: 6821, priceOneYearAgo: 6724, marketCap: 421000,
    peRatio: 29.8, sectorPE: 22.4, promoterHolding: 55.93,
    description: 'Bajaj Finance Limited is India\'s leading NBFC and the most valuable non-banking financial company by market cap. It operates a diversified lending business across consumer B2C (EMI cards), SME, commercial, rural, and mortgages. With 85M+ customer accounts and 4,800+ branches, it is the dominant player in consumer durable financing in India.',
    financials: {
      years: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      revenue: [24108, 23758, 29973, 42738, 55981],
      netProfit: [5264, 4420, 7028, 11508, 14451],
      ebitda: [12234, 11456, 16234, 24567, 32341],
      ebitdaMargin: [50.7, 48.2, 54.2, 57.5, 57.8],
      roe: [21.4, 15.2, 21.8, 26.4, 22.8],
      roce: [12.4, 10.8, 13.4, 16.2, 14.8],
    },
    ratios: { roe: 22.8, roce: 14.8, operatingMargin: 57.8, netProfitMargin: 25.8,
      debtToEquity: 3.42, interestCoverage: 4.8, currentRatio: 1.2, peg: 1.8, evEbitda: 18.4, pbRatio: 6.2 },
    balanceSheet: { totalDebt: 267000, cashEquivalents: 24567, totalAssets: 345000,
      totalEquity: 78234, operatingCashFlow: 28234, freeCashFlow: 24567, workingCapital: 34567 },
    competitors: [
      { symbol: 'BAJAJFINSV', name: 'Bajaj Finserv', revenue: 89234, marketCap: 248000, pe: 24.8, roe: 16.2, debtToEquity: 2.8 },
      { symbol: 'CHOLAFIN', name: 'Cholamandalam Finance', revenue: 18234, marketCap: 98000, pe: 28.4, roe: 18.4, debtToEquity: 4.2 },
      { symbol: 'SHRIRAMFIN', name: 'Shriram Finance', revenue: 34234, marketCap: 112000, pe: 14.8, roe: 14.8, debtToEquity: 3.8 },
    ],
    revenueGrowthYoY: 31.0, profitGrowthYoY: 25.6, revenueCAGR5Y: 18.4,
    valuation: { pe: 29.8, sectorPE: 22.4, evEbitda: 18.4, peg: 1.8, dcfValue: 7800, fairValueLow: 6500, fairValueHigh: 8500 },
    risks: {
      regulatory: 'Medium — RBI increasing regulatory scrutiny on NBFCs post IL&FS crisis. Any regulatory action on top-up loans or EMI card limits could impact AUM.',
      debt: 'Medium — High leverage typical of NBFCs (D/E 3.42x). Any liquidity crunch in capital markets or credit rating downgrade could spike borrowing costs.',
      competitive: 'Medium — Banking sector entering consumer financing aggressively. Fintech NBFCs (CASHe, KreditBee) disrupting lower-ticket segments.',
      management: 'Low — Rajeev Jain has built Bajaj Finance over 18 years with exceptional capital allocation and risk management. Track record through 3 credit cycles.',
    },
    growthDrivers: [
      'EMI card base expanding to 100M+ by FY26 — highest cross-sell opportunity in Indian retail finance',
      'Bajaj Pay UPI and payments business enabling low-cost digital customer acquisition at scale',
      'Mortgage business scaling rapidly — ₹50,000 Cr AUM target by FY26 in underpenetrated market',
      'Rural B2C expansion across 2,000+ small towns creating new growth vector',
      'Wealth management launch targeting ₹30,000 Cr AUM — high-margin fee income business',
    ],
    longTermOutlook: 'Bajaj Finance is India\'s best-in-class NBFC with a unique ability to underwrite high-frequency small-ticket consumer loans profitably at scale. Its proprietary risk models and 85M+ customer database create a formidable moat. AUM growth of 28–32% CAGR over 3 years, combined with improving ROA trajectory, should drive 25%+ earnings CAGR. The stock\'s premium valuation is justified by superior growth and best-in-class underwriting. Long-term investors targeting India\'s credit growth story should hold with 3–5 year horizon.',
    replacementStocks: [
      { symbol: 'CHOLAFIN', name: 'Cholamandalam Finance', reason: 'Faster AUM growth (35%+) in vehicle finance and home equity at lower valuation than Bajaj Finance' },
      { symbol: 'SHRIRAMFIN', name: 'Shriram Finance', reason: 'Post-merger synergies underappreciated — deep rural commercial vehicle franchise with 4%+ dividend yield' },
      { symbol: 'HDFCBANK', name: 'HDFC Bank', reason: 'Banking license provides structural cost advantage over NBFCs — access to CASA deposits lowers funding cost by 200 bps' },
    ],
  },
}

// ─── All stocks — 200+ from extended NSE list ────────────────────────────────

export const ALL_STOCKS: StockSummary[] = EXTENDED_STOCKS

export const SECTOR_PE: Record<string, number> = SECTOR_PE_MAP

export const SECTORS = [
  'IT', 'Banking', 'Finance', 'Pharma', 'FMCG', 'Auto',
  'Energy', 'Infra', 'Metals', 'Consumer', 'Cement', 'CapGoods',
  'Chemicals', 'Telecom', 'Hotels', 'Textile', 'Media', 'Diversified',
]

export function getStockSummary(symbol: string): StockSummary | undefined {
  return ALL_STOCKS.find(s => s.symbol === symbol.toUpperCase())
}

export function getFullStock(symbol: string): StockData | undefined {
  return FULL_STOCKS[symbol.toUpperCase()]
}

export function getStocksBySector(sector: string): StockSummary[] {
  return ALL_STOCKS.filter(s => s.sector === sector)
}

export function getMultibaggerCandidates(filters?: {
  minROCE?: number; maxDtoE?: number; minPromoter?: number
  maxMCap?: number; minRevenueCAGR?: number
}): StockSummary[] {
  const f = {
    minROCE: filters?.minROCE ?? 20,
    maxDtoE: filters?.maxDtoE ?? 0.5,
    minPromoter: filters?.minPromoter ?? 50,
    maxMCap: filters?.maxMCap ?? 50000,
    minRevenueCAGR: filters?.minRevenueCAGR ?? 15,
  }
  return ALL_STOCKS.filter(s =>
    s.roce >= f.minROCE &&
    s.debtToEquity <= f.maxDtoE &&
    s.promoterHolding >= f.minPromoter &&
    s.marketCap <= f.maxMCap &&
    s.revenueCAGR5Y >= f.minRevenueCAGR
  )
}

export function screenStocks(conditions: Array<{ field: string; op: string; value: number }>): StockSummary[] {
  if (conditions.length === 0) return ALL_STOCKS
  return ALL_STOCKS.filter(stock => {
    return conditions.every(({ field, op, value }) => {
      const stockVal = (stock as Record<string, unknown>)[field]
      if (typeof stockVal !== 'number') return false
      switch (op) {
        case '>': return stockVal > value
        case '<': return stockVal < value
        case '>=': return stockVal >= value
        case '<=': return stockVal <= value
        case '=': return stockVal === value
        default: return true
      }
    })
  })
}
