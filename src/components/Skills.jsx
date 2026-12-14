import SectionHeading from './SectionHeading.jsx'
import SkillCard from './SkillCard.jsx'
import { skills } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 py-16 dark:bg-slate-900/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Tech stack" title="Skills & tools" subtitle="Technologies I use to design, build and ship." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => <SkillCard key={skill.id} {...skill} />)}
        </div>
      </div>
    </section>
  )
}
