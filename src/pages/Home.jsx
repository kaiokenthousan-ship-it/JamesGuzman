import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Skills from '../components/Skills.jsx'
import Projects from '../components/Projects.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects limit={3} />
      <div className="pb-16 text-center">
        <Link to="/projects" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">See all projects →</Link>
      </div>
    </>
  )
}
