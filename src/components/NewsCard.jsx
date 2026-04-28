import { motion } from 'framer-motion'

export default function NewsCard({ item, index }) {
  const title = item.title || item.headline || 'Untitled headline'
  const description = item.description || item.summary || 'No description available.'
  const source = typeof item.source === 'string' ? item.source : item.source?.name || 'Unknown source'
  const url = item.url || item.link || '#'

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/85 p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.8)] transition duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-slate-800/95"
    >
      <a href={url} target="_blank" rel="noreferrer" className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold leading-7 text-white">{title}</h3>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.32em] text-slate-400">
            {source}
          </span>
        </div>
        <p className="text-sm leading-6 text-slate-300">{description}</p>
        <div className="flex items-center justify-between text-sm text-slate-400 transition group-hover:text-violet-200">
          <span className="font-medium">Read article</span>
          <span aria-hidden="true">↗</span>
        </div>
      </a>
    </motion.article>
  )
}
