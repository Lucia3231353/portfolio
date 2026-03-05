import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", lineHeight: 1.6 }}>
      <Navbar />

      <div id="top">
        <Hero />
        <h1>Hi, I'm Lucia</h1>
        <p>
          Fronted Developer focused on building clean, responsive web
          applications with React and TypeScript.
        </p>
      </div>

      <div id="about">
        <About />
      </div>

      <div id="skills">
        <Skills />
      </div>

      <div id="projects">
        <Projects />
      </div>

      <div id="contact">
        <Contact />
      </div>
    </div>
  );
}
