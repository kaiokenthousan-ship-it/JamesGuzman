export default function ProjectCard({ project, onOpen }) {
  const { title, category, description, tags } = project
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <span className="mb-2 w-fit rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-slate-800 dark:text-brand-400">{category}</span>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs dark:bg-slate-800">{tag}</li>
        ))}
      </ul>
      <button onClick={() => onOpen(project)} className="mt-5 self-start text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400">
        View details →
      </button>
    </article>
  )
}
