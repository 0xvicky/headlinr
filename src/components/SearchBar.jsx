import { motion } from 'framer-motion'

export default function SearchBar({ query, onChange, onSubmit, loading }) {
  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="mx-auto mt-10 flex w-full max-w-3xl items-center justify-center"
    >
      <div className="flex w-full gap-3 rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 shadow-glow ring-1 ring-white/5 backdrop-blur-xl sm:px-5">
        <label htmlFor="search" className="sr-only">
          Search news query
        </label>
        <input
          id="search"
          type="text"
          value={query}
          onChange={onChange}
          placeholder="Search AI news, politics, technology..."
          className="w-full bg-transparent text-base font-medium text-white placeholder:text-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </motion.form>
  )
}
