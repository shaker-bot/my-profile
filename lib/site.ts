import type { Metadata } from "next";
import { caseStudies, caseStudyPath } from "./caseStudies";

/*
  Where the site lives, and the metadata every page shares: a canonical
  URL plus the Open Graph and Twitter tags that give a pasted link its
  title, description and preview image.
*/

export const SITE_URL = "https://shakerbot.dev";
export const SITE_NAME = "Abhishek Mathews";

/** Served from /public and drawn by `npm run og`. 1200×630 is the size link previews expect. */
export const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Abhishek Mathews, Senior Software Engineer: cloud platforms, identity and developer tools.",
};

/** Every route in the static export, for the sitemap. */
export const ROUTES: string[] = [
  "/",
  "/projects",
  ...caseStudies.map((study) => caseStudyPath(study.slug)),
  "/hobbies",
];

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** One of ROUTES. */
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
