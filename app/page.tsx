import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import FeaturedProjects from "@/components/FeaturedProjects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import OffTheClock from "@/components/OffTheClock";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Abhishek Mathews — Senior Software Engineer",
  description:
    "The portfolio & curriculum vitæ of Abhishek Mathews — a Senior Software Engineer building cloud platforms, developer tools, and full-stack systems that hold up at scale.",
  path: "/",
});

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen overflow-x-clip">
      <Hero />
      <Highlights />
      <FeaturedProjects />
      <Experience />
      <Skills />
      <Education />
      <OffTheClock />
      <Footer />
    </main>
  );
}
