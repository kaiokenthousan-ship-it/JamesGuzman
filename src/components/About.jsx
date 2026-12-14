import SectionHeading from './SectionHeading.jsx'
import ExperienceItem from './ExperienceItem.jsx'
import { profile, experience } from '../data/profile.js'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="About" title="A bit about me" />
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-slate-600 dark:text-slate-300">
          {profile.bio.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>
        <ol className="space-y-4 border-l-2 border-brand-100 pl-5 dark:border-slate-800">
          {experience.map((item) => <ExperienceItem key={item.id} {...item} />)}
        </ol>
      </div>
    </section>
  )
}
