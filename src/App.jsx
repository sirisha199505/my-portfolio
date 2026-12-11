import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Products from './components/Products'
import Effects from './components/Effects'
import Loader from './components/Loader'
import Marquee from './components/Marquee'
import ThemeSwitcher from './components/ThemeSwitcher'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Loader />
      <Effects />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Products />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </>
  )
}
