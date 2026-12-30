import { OG_IMAGE, ROUTES, SITE_URL, pageMetadata } from "@/lib/site";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("pageMetadata", () => {
  const meta = pageMetadata({
    title: "Projects – Abhishek Mathews",
    description: "Side projects.",
    path: "/projects",
  });

  it("sets the page's own canonical URL", () => {
    expect(meta.alternates).toEqual({ canonical: "/projects" });
  });

  it("repeats the title and description in the Open Graph tags", () => {
    expect(meta.openGraph).toMatchObject({
      title: "Projects – Abhishek Mathews",
      description: "Side projects.",
      url: "/projects",
      images: [OG_IMAGE],
    });
  });

  it("asks for a large image card on Twitter", () => {
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", images: [OG_IMAGE] });
  });

  it("uses a preview image of the size link previews expect", () => {
    expect(OG_IMAGE).toMatchObject({ width: 1200, height: 630 });
    expect(OG_IMAGE.alt).not.toBe("");
  });
});

describe("sitemap and robots", () => {
  it("lists every route as an absolute URL on the site's domain", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(ROUTES.length);
    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/projects`);
    expect(urls).toContain(`${SITE_URL}/hobbies`);
    expect(urls).toContain(`${SITE_URL}/projects/mashle`);
  });

  it("allows crawling and points to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${SITE_URL}/sitemap.xml`,
    });
  });
});
