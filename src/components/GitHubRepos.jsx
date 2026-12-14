import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { profile } from '../data/profile.js'

function RepoCard({ name, description, html_url, language, stargazers_count }) {
  return (
    <a href={html_url} target="_blank" rel="noreferrer" className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="font-semibold text-brand-600 dark:text-brand-400">{name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{description || 'No description provided.'}</p>
      <div className="mt-3 flex gap-4 text-xs text-slate-500">
        {language && <span>● {language}</span>}
        <span>★ {stargazers_count}</span>
      </div>
    </a>
  )
}

// Optional bonus: live data from the GitHub REST API with loading / error states
export default function GitHubRepos() {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(Boolean(profile.github))
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!profile.github) return undefined
    const controller = new AbortController()
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/${profile.github}/repos?sort=updated&per_page=6`, { signal: controller.signal })
        if (!res.ok) throw new Error(`GitHub responded with ${res.status}`)
        setRepos(await res.json())
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [])

  if (!profile.github) return null

  return (
    <section id="github" className="bg-slate-50 py-16 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Live from GitHub" title="Latest repositories" subtitle={`Fetched in real time from @${profile.github}.`} />
        {loading && <p className="animate-pulse text-slate-500">Loading repositories…</p>}
        {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">Could not load repositories: {error}</p>}
        {!loading && !error && repos.length === 0 && <p className="text-slate-500">No public repositories yet.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => <RepoCard key={repo.id} {...repo} />)}
        </div>
      </div>
    </section>
  )
}
