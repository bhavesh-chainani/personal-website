import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Proficiencies from '@/components/Proficiencies'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Interactions from '@/components/Interactions'

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Proficiencies />
        <Contact />
      </main>
      <Footer />
      <Interactions />
    </>
  )
}
