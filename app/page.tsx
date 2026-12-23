import About from "@/src/components/About";
import Contact from "@/src/components/Contact";
import Education from "@/src/components/Education";
import Experience from "@/src/components/Experience";
import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import Navbar from "@/src/components/Navbar";
import Projects from "@/src/components/Projects";
import ScrollMotion from "@/src/components/ScrollMotion";
import Skills from "@/src/components/Skills";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
