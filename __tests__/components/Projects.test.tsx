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

describe("Projects", () => {
  it("renders the page heading", () => {
    render(<Projects />);
    expect(screen.getByRole("heading", { level: 1, name: "Side Projects" })).toBeInTheDocument();
  });

  it("renders one article per project, Dawa then Mashle", () => {
    render(<Projects />);
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(2);
    expect(within(articles[0]).getByRole("heading", { level: 2 })).toHaveTextContent("Dawa");
    expect(within(articles[1]).getByRole("heading", { level: 2 })).toHaveTextContent("Mashle");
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

  it("links the live Mashle site and has no live link for Dawa", () => {
    render(<Projects />);
    const mashle = screen.getByRole("article", { name: "Mashle" });
    expect(within(mashle).getByRole("link", { name: /open mashle/i })).toHaveAttribute(
      "href",
      "https://mashle-nu.vercel.app"
    );
    const dawa = screen.getByRole("article", { name: "Dawa" });
    expect(within(dawa).queryByRole("link", { name: /open dawa/i })).not.toBeInTheDocument();
  });
});
