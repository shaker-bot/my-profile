import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Projects – Abhishek Mathews",
  description: "Side projects Abhishek Mathews is building: Dawa, a medication tracker for caregivers, and Mashle, private word games for friends.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="min-h-screen">
      <Navbar />
      <Projects />
      <Footer />
    </main>
  );
}
