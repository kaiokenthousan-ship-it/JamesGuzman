import { profile } from '../data/profile.js'

const socials = [
  { id: 1, label: 'GitHub', href: profile.links.github },
  { id: 2, label: 'LinkedIn', href: profile.links.linkedin },
  { id: 3, label: 'Email', href: profile.links.email },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>© 2026 {profile.name}. Built with React, Vite &amp; Tailwind CSS.</p>
        <ul className="flex gap-4">
          {socials.filter(({ href }) => href).map(({ id, label, href }) => (
            <li key={id}><a href={href} target="_blank" rel="noreferrer" className="hover:text-brand-600 dark:hover:text-brand-400">{label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
