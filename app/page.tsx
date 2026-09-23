import About from "@/src/components/About";
import Currently from "@/src/components/Currently";
import Contact from "@/src/components/Contact";
import Experience from "@/src/components/Experience";
import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import Navbar from "@/src/components/Navbar";
import Projects from "@/src/components/Projects";
import Skills from "@/src/components/Skills";


export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Currently />
        <Contact />
   
      </main>
      <Footer/>
    </>
  );
}