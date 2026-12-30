import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import OffTheClock from "@/components/OffTheClock";
import Footer from "@/components/Footer";
import SiteGate from "@/components/SiteGate";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Abhishek Mathews — Senior Software Engineer",
  description:
    "The portfolio & curriculum vitæ of Abhishek Mathews — a Senior Software Engineer building cloud platforms, developer tools, and full-stack systems that hold up at scale.",
  path: "/",
});

export default function Home() {
  return (
    <SiteGate>
      <main id="main-content" className="min-h-screen overflow-x-clip">
        <Navbar />
        <Hero />
        <Highlights />
        <Experience />
        <Skills />
        <Education />
        <OffTheClock />
        <Footer />
      </main>
    </SiteGate>
  );
}
