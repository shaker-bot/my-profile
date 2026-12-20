import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import TerminalGate from "@/components/TerminalGate";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen">
      <TerminalGate>
        <Navbar />
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Footer />
      </TerminalGate>
    </main>
  );
}
