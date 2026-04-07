import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Skills from '@/components/Experience'
import Contact from '@/components/Contact'
import Navbar from '@/components/Navbar'
import CustomCursor from '@/components/CustomCursor'

export default function Home() {
  return (
    <main className="custom-cursor">
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}
