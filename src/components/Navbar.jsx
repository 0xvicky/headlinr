import { motion } from 'framer-motion'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
]

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-violet-500/20">
            N
          </span>
          NewsAI
        </a>
        <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {links.map((item) => (
            <a key={item.name} href={item.href} className="transition hover:text-white">
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  )
}
