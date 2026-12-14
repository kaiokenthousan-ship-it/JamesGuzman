import { Link } from 'react-router-dom'
import { profile } from '../data/profile.js'

export default function Hero() {
  const initials = profile.name.split(' ').map((w) => w[0]).slice(0, 2).join('')
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-5 md:py-24">
      <div className="md:col-span-3">
        <p className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 dark:bg-slate-800 dark:text-brand-400">
          👋 Hi, I&apos;m
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl font-semibold text-brand-600 dark:text-brand-400">{profile.role}</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profile.track} · {profile.location}</p>
        <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">{profile.tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/projects" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white shadow transition hover:bg-brand-700">
            View my projects
          </Link>
          <Link to="/contact" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            Get in touch
          </Link>
        </div>
      </div>
      <div className="flex justify-center md:col-span-2">
        <div className="flex h-48 w-48 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-purple-500 text-6xl font-extrabold text-white shadow-xl sm:h-64 sm:w-64 sm:text-7xl">
          {initials}
        </div>
      </div>
    </section>
  )
}
