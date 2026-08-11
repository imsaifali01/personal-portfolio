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

function App() {
  return (
    <>
      {/* =========================================
          BACKGROUND VIDEO
      ========================================= */}

      <div className="background-video">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src="/videos/portfolio3.mp4"
            type="video/mp4"
          />

          Your browser does not support
          the video tag.
        </video>
      </div>

      {/* =========================================
          VIDEO OVERLAY
      ========================================= */}

      <div className="background-video-overlay" />

      {/* =========================================
          NAVBAR
      ========================================= */}

      <Navbar />

      {/* =========================================
          MAIN PORTFOLIO
      ========================================= */}

      <main>

        <Hero />

        <About />

        <Skills />

        <Tools />

        <Projects />

        <Certifications />

        <Github />

        <Contact />

      </main>

      {/* =========================================
          FOOTER
      ========================================= */}

      <Footer />
    </>
  );
}

export default App;