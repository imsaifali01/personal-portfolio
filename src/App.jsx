import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Tools from "./components/Tools/Tools";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Github from "./components/Github";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MotionConfig } from "framer-motion";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Tools />
        <Projects />
        <Certifications />
        <Github />
        <Contact />
      </main>
      <Footer />
      </>
    </MotionConfig>
  );
}

export default App;
