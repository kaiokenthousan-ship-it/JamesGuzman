export default function ExperienceItem({ title, place, period, detail }) {
  return (
    <li className="relative">
      <span className="absolute -left-[1.65rem] top-1.5 h-3 w-3 rounded-full bg-brand-500" />
      <p className="text-xs font-semibold uppercase text-brand-600 dark:text-brand-400">{period}</p>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">{place}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{detail}</p>
    </li>
  )
}
