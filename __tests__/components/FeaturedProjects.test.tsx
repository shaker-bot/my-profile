import { render, screen, within } from "@testing-library/react";
import FeaturedProjects from "@/components/FeaturedProjects";
import { projects } from "@/lib/projects";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ sizes, ...props }: any) => <img {...props} />,
}));

describe("FeaturedProjects", () => {
  it("renders the section heading and intro", () => {
    render(<FeaturedProjects />);
    expect(screen.getByRole("heading", { level: 2, name: "Side projects" })).toBeInTheDocument();
    expect(screen.getByText(/building in my own time/i)).toBeInTheDocument();
  });

  it("renders one card per project, in the order of lib/projects", () => {
    render(<FeaturedProjects />);
    const names = screen.getAllByRole("article").map((card) => within(card).getByRole("heading", { level: 3 }).textContent);
    expect(names).toEqual(projects.map((p) => p.name));
  });

  it("shows each project's tagline, status, platforms and screenshot", () => {
    render(<FeaturedProjects />);
    const cards = screen.getAllByRole("article");
    projects.forEach((project, i) => {
      const card = within(cards[i]);
      expect(card.getByText(project.tagline)).toBeInTheDocument();
      expect(card.getByText(project.status)).toBeInTheDocument();
      expect(card.getByText(project.platforms)).toBeInTheDocument();
      expect(card.getByRole("img", { name: project.screenshot.alt })).toHaveAttribute("src", project.screenshot.src);
    });
  });

  it("links each card to that project's write-up, named by the project alone", () => {
    render(<FeaturedProjects />);
    for (const project of projects) {
      expect(screen.getByRole("link", { name: project.name })).toHaveAttribute("href", `/projects#${project.slug}`);
    }
  });

  it("links to the full Projects page", () => {
    render(<FeaturedProjects />);
    expect(screen.getByRole("link", { name: /see my side projects/i })).toHaveAttribute("href", "/projects");
  });
});
