'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { TrendingUp, Search, Sun, Moon, Menu, X, BarChart2 } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { cn } from '@/lib/utils'
import { ALL_STOCKS } from '@/lib/data/fallback'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/market', label: 'Market' },
  { href: '/sectors', label: 'Sectors' },
  { href: '/multibagger', label: 'Multibagger' },
  { href: '/screener', label: 'Screener' },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { theme, toggle } = useTheme()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof ALL_STOCKS>([])
  const [open, setOpen] = useState(false)

  const handleSearch = (q: string) => {
    setQuery(q)
    if (q.length < 1) { setResults([]); return }
    const filtered = ALL_STOCKS.filter(
      s => s.symbol.toLowerCase().includes(q.toLowerCase()) ||
           s.name.toLowerCase().includes(q.toLowerCase())
    ).slice(0, 6)
    setResults(filtered)
  }

  const go = (symbol: string) => {
    setQuery('')
    setResults([])
    router.push(`/stock/${symbol}`)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-indigo-600 dark:text-indigo-400 shrink-0">
          <BarChart2 className="w-5 h-5" />
          <span className="hidden sm:block">StockScope</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1 ml-2">
          {NAV.map(n => (
            <Link key={n.href} href={n.href}
              className={cn('px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
                pathname === n.href
                  ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800'
              )}
            >{n.label}</Link>
          ))}
        </div>

        {/* Search */}
        <div className="flex-1 max-w-sm ml-auto relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text" value={query}
              onChange={e => handleSearch(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && results.length > 0) go(results[0].symbol) }}
              placeholder="Search stock..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg bg-gray-100 dark:bg-gray-800 border border-transparent focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400 dark:focus:border-indigo-600"
            />
          </div>
          {results.length > 0 && (
            <div className="absolute top-full mt-1 left-0 right-0 card shadow-lg z-50 overflow-hidden animate-fade-in">
              {results.map(s => (
                <button key={s.symbol} onClick={() => go(s.symbol)}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-800 text-left transition-colors">
                  <div>
                    <span className="font-semibold text-sm text-gray-900 dark:text-gray-100">{s.symbol}</span>
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">{s.name}</span>
                  </div>
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-gray-600 dark:text-gray-300">{s.sector}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme toggle */}
        <button onClick={toggle} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400">
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Mobile menu toggle */}
        <button onClick={() => setOpen(o => !o)} className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-3 flex flex-col gap-1">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
              className={cn('px-3 py-2 rounded-lg text-sm font-medium',
                pathname === n.href ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300' : 'text-gray-700 dark:text-gray-300'
              )}
            >{n.label}</Link>
          ))}
        </div>
      )}
    </nav>
  )
}
