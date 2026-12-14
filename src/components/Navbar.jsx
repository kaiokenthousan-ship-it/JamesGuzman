import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks, profile } from '../data/profile.js'

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="rounded-lg border border-slate-300 px-3 py-2 text-sm transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
    >
      {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
    </button>
  )
}

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false) // mobile menu toggle

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-50 text-brand-700 dark:bg-slate-800 dark:text-brand-400'
        : 'text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="text-lg font-extrabold tracking-tight" onClick={() => setOpen(false)}>
          {profile.name.split(' ').slice(-1)[0]}<span className="text-brand-500">.dev</span>
        </Link>

        {/* desktop */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label, to }) => (
            <NavLink key={id} to={to} end={to === '/'} className={linkClass}>{label}</NavLink>
          ))}
          <div className="ml-3"><ThemeToggle theme={theme} toggleTheme={toggleTheme} /></div>
        </div>

        {/* mobile toggle */}
        <button
          className="rounded-lg border border-slate-300 px-3 py-2 md:hidden dark:border-slate-700"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {open && (
        <div className="space-y-1 border-t border-slate-200 px-4 pb-4 pt-2 md:hidden dark:border-slate-800">
          {navLinks.map(({ id, label, to }) => (
            <NavLink key={id} to={to} end={to === '/'} className={(s) => `block ${linkClass(s)}`} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <div className="pt-2"><ThemeToggle theme={theme} toggleTheme={toggleTheme} /></div>
        </div>
      )}
    </header>
  )
}
