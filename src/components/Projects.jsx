import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { projects } from '../data/profile.js'

const categories = ['All', ...new Set(projects.map((p) => p.category))]

export default function Projects({ limit }) {
  const [category, setCategory] = useState('All') // category filter
  const [query, setQuery] = useState('') // live search
  const [selected, setSelected] = useState(null) // modal

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = projects.filter((p) => {
      const inCategory = category === 'All' || p.category === category
      const inSearch = !q || [p.title, p.description, ...p.tags].join(' ').toLowerCase().includes(q)
      return inCategory && inSearch
    })
    return limit ? list.slice(0, limit) : list
  }, [category, query, limit])

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Work" title="Projects showcase" subtitle="Selected class projects from web, mobile, embedded and database courses." />

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                category === c ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or tech…"
          aria-label="Search projects"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500 sm:w-64 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-slate-500">No projects match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
        </div>
      )}

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
