import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Outcomes from "@/components/Outcomes";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import Terminal from "@/components/Terminal";

export default function Home() {
  return (
    <>
      <Terminal />
      <div id="site" className="site-shell">
        <Navbar />
        <main id="main-content" className="min-h-screen">
          <Hero />
          <Outcomes />
          <Experience />
          <Skills />
          <Education />
        </main>
        <Footer />
      </div>
    </>
  );
}
