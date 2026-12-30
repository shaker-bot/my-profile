import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import Footer from "@/components/Footer";
import { caseStudies, caseStudyFor, caseStudyPath } from "@/lib/caseStudies";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/* The site is a static export, so every case study is built ahead of time and nothing else matches. */
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = caseStudyFor((await params).slug);
  if (!found) return {};
  return pageMetadata({
    title: `${found.project.name} case study – Abhishek Mathews`,
    description: `How ${found.project.name} is built and why. ${found.study.lede}`,
    path: caseStudyPath(found.project.slug),
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const found = caseStudyFor((await params).slug);
  if (!found) notFound();

  return (
    <main id="main-content" className="min-h-screen">
      <CaseStudy study={found.study} project={found.project} />
      <Footer />
    </main>
  );
}
