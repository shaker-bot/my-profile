import { render, screen, within } from "@testing-library/react";
import Projects from "@/components/Projects";
import { projects } from "@/lib/projects";

jest.mock("framer-motion", () => {
  const React = require("react");
  const makeMotion = (tag: string) =>
    React.forwardRef(({ children, ...props }: any, ref: any) => {
      const { initial, animate, exit, transition, variants, custom, viewport, whileInView, whileHover, whileTap, ...rest } = props;
      return React.createElement(tag, { ...rest, ref }, children);
    });
  return {
    motion: { div: makeMotion("div"), article: makeMotion("article"), section: makeMotion("section") },
  };
});

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ sizes, ...props }: any) => <img {...props} />,
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("Projects", () => {
  it("links to the case study from the project that has one, and only that one", () => {
    render(<Projects />);
    const links = screen.getAllByRole("link", { name: /read the case study/i });
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName("Read the case study for Mashle");
    expect(links[0]).toHaveAttribute("href", "/projects/mashle");
  });

  it("renders the page heading", () => {
    render(<Projects />);
    expect(screen.getByRole("heading", { level: 1, name: "Side projects" })).toBeInTheDocument();
  });

  it("gives each project an anchor the home page's cards can link to", () => {
    render(<Projects />);
    const ids = screen.getAllByRole("article").map((article) => article.id);
    expect(ids).toEqual(projects.map((p) => p.slug));
  });

  it("renders one article per project, Dawa, Mashle, Noidisbo, then Blood Boy", () => {
    render(<Projects />);
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(4);
    expect(within(articles[0]).getByRole("heading", { level: 2 })).toHaveTextContent("Dawa");
    expect(within(articles[1]).getByRole("heading", { level: 2 })).toHaveTextContent("Mashle");
    expect(within(articles[2]).getByRole("heading", { level: 2 })).toHaveTextContent("Noidisbo");
    expect(within(articles[3]).getByRole("heading", { level: 2 })).toHaveTextContent("Blood Boy");
  });

  it.each(projects)("shows $name's screenshot, tagline and tools", (project) => {
    render(<Projects />);
    const article = screen.getByRole("article", { name: project.name });
    const img = within(article).getByRole("img");
    expect(img).toHaveAttribute("src", project.screenshot.src);
    expect(img).toHaveAttribute("alt", project.screenshot.alt);
    expect(within(article).getByText(project.tagline)).toBeInTheDocument();
    for (const group of project.toolGroups) {
      expect(within(article).getByText(group.label)).toBeInTheDocument();
      for (const tool of group.tools) {
        expect(within(article).getByText(tool)).toBeInTheDocument();
      }
    }
  });

  it.each(projects)("links $name's source repository in a new tab", (project) => {
    render(<Projects />);
    const article = screen.getByRole("article", { name: project.name });
    const source = within(article).getByRole("link", { name: /source/i });
    expect(source).toHaveAttribute("href", project.repo);
    expect(source).toHaveAttribute("target", "_blank");
    expect(source).toHaveAttribute("rel", "noopener noreferrer");
  });

  it.each([
    ["Dawa", "https://dawa-eta.vercel.app"],
    ["Mashle", "https://mashle-nu.vercel.app"],
  ])("links the live %s site in a new tab", (name, url) => {
    render(<Projects />);
    const article = screen.getByRole("article", { name });
    const open = within(article).getByRole("link", { name: new RegExp(`open ${name}`, "i") });
    expect(open).toHaveAttribute("href", url);
    expect(open).toHaveAttribute("target", "_blank");
  });

  it.each(["Noidisbo", "Blood Boy"])("shows no Open link for %s, which has no live site", (name) => {
    render(<Projects />);
    const article = screen.getByRole("article", { name });
    expect(within(article).queryByRole("link", { name: /^open/i })).not.toBeInTheDocument();
  });
});
