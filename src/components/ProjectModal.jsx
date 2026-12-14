import { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  // close with Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!project) return null
  const { title, category, description, tags, repo, live } = project

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase text-brand-600 dark:text-brand-400">{category}</span>
            <h3 className="text-2xl font-bold">{title}</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">✕</button>
        </div>
        <p className="mt-4 text-slate-600 dark:text-slate-300">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => <li key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">{tag}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {repo && <a href={repo} target="_blank" rel="noreferrer" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">Source code</a>}
          {live && <a href={live} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">Live demo</a>}
        </div>
      </div>
    </div>
  )
}
