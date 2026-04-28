import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import SearchBar from './components/SearchBar.jsx'
import NewsList from './components/NewsList.jsx'

function useDebounce(value, delay = 200) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedValue(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [lastSearch, setLastSearch] = useState('')
  const debouncedQuery = useDebounce(query, 200)

  const fetchNews = async (term) => {
    setStatus('loading')
    setError(null)
    setLastSearch(term)

    try {
      const response = await fetch('http://127.0.0.1:8000/get_news', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: term }),
      })

      if (!response.ok) {
        throw new Error('The news service returned an error.')
      }

      const data = await response.json()
      const items = Array.isArray(data?.summary)? data?.summary : []
      setResults(items)
      setStatus('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch news.')
      setStatus('error')
      setTimeout(() => {
        // console.log("This prints after 2 seconds");
        setStatus('idle')
      }, 5000); // 200
      // 0ms = 2 seconds
      setResults([])
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const queryValue = query.trim()
    if (!queryValue) return
    fetchNews(queryValue)
  }

  const emptyState = status === 'success' && results.length === 0

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-5 pt-28 pb-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-glow" />

        <section id="home" className="relative z-10 mx-auto w-full max-w-4xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            AI News Agent
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
            Get latest news instantly
          </p>

          <SearchBar query={query} onChange={(event) => setQuery(event.target.value)} onSubmit={handleSubmit} loading={status === 'loading'} />

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5 text-left text-sm text-slate-400 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]">
            <p className="font-medium text-slate-200">What’s happening</p>
            <p className="mt-2">Type a query like “AI news”, “India politics”, or “technology trends” and hit Enter.</p>
            <p className="mt-3 text-xs text-slate-500">
              Input preview: <span className="text-slate-300">{debouncedQuery || '—'}</span>
            </p>
          </div>
        </section>

        <section className="relative z-10 mt-12">
          {status === 'loading' && (
            <div className="mx-auto flex max-w-3xl items-center justify-center rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-8 text-slate-300 shadow-lg shadow-slate-950/40">
              <div className="mr-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-600 border-t-violet-400" />
              Loading latest stories...
            </div>
          )}

          {status === 'error' && (
            <div className="mx-auto max-w-3xl rounded-3xl border border-red-500/20 bg-red-500/10 px-6 py-8 text-red-100 shadow-sm shadow-red-500/10">
              <p className="text-sm font-semibold">Unable to load news.</p>
              <p className="mt-2 text-sm">{error}</p>
            </div>
          )}

          {emptyState && (
            <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/80 px-6 py-12 text-slate-400 shadow-xl shadow-slate-950/30">
              <p className="text-lg font-semibold text-white">No results found</p>
              <p className="mt-2">Try another query or refresh to search again.</p>
            </div>
          )}

          {status === 'success' && results.length > 0 && (
            <div className="mt-8">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Top results</p>
                  <p className="mt-2 text-xl font-semibold text-white">Latest headlines for “{lastSearch}”</p>
                </div>
                <p className="text-sm text-slate-400">{results.length} result{results.length === 1 ? '' : 's'}</p>
              </div>
              <NewsList results={results} />
            </div>
          )}
        </section>

        <section id="about" className="relative z-10 mt-20 rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-slate-400 shadow-[0_30px_80px_-35px_rgba(15,23,42,0.8)]">
          <h2 className="text-xl font-semibold text-white">About NewsAI</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7">
            NewsAI delivers a fast, modern dashboard for searching the latest articles. It is built with React, Tailwind CSS, and Framer Motion to create a polished dark mode experience.
          </p>
        </section>
      </main>
    </div>
  )
}

export default App
