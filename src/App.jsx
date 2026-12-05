import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import GuideWalker from "./components/layout/GuideWalker";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

function App() {

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-accent px-4 py-2 font-display font-medium text-accent-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <GuideWalker />
    </div>
  )
}

export default App
