import './App.css'
import About from './components/About'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Education from './components/Education'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Hero from './sections/Hero'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Projects />
        <Achievements />
        <div className="profile page-width">
          <Skills />
          <About />
        </div>
        <Education />
      </main>
      <Contact />
    </>
  )
}

export default App
