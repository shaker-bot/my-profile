import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects – Abhishek Mathews",
  description: "Side projects Abhishek Mathews is building: Dawa, a medication tracker for caregivers; Mashle, private word games for friends; Noidisbo, a Markdown notes app; and Blood Boy, six small programs in the Blood language.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      <Projects />
      <Footer />
    </main>
  );
}
