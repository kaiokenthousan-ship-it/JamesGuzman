import SectionHeading from '../components/SectionHeading.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { profile } from '../data/profile.js'

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Contact" title="Let's work together" subtitle="Have a question or an opportunity? Send me a message or reach out on social media." />
      <ContactForm />
      <p className="mt-6 text-sm text-slate-500">
        Or find me on <a className="text-brand-600 underline" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a> and{' '}
        <a className="text-brand-600 underline" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>.
      </p>
    </section>
  )
}
