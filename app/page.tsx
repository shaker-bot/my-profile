import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Impact from "@/components/Impact";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import TerminalGate from "@/components/TerminalGate";
import { SiteLockProvider } from "@/components/SiteLock";

export default function Home() {
  return (
    <SiteLockProvider>
      <TerminalGate />
      <div id="site">
        <main id="main-content" className="min-h-screen">
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Impact />
          <Skills />
          <Education />
          <Footer />
        </main>
      </div>
    </SiteLockProvider>
  );
}
