import React from 'react'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      {/* Global visual layers */}
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />
      <Hero />

      {/* Diagonal marquee ribbon between Hero and About */}
      <div className="relative bg-black py-10 md:py-16 overflow-hidden">
        <Marquee
          items={['Full Stack Developer', 'React', 'Node.js', 'Tailwind', 'UI / UX', 'Creative']}
          tilt={-3}
          duration={24}
        />
      </div>

      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  )
}

export default App
