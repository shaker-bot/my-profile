import { render, screen, within } from "@testing-library/react";
import CaseStudy from "@/components/CaseStudy";
import { caseStudyFor } from "@/lib/caseStudies";

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ sizes, priority, ...props }: any) => <img {...props} />,
}));

const { study, project } = caseStudyFor("mashle")!;
const renderStudy = () => render(<CaseStudy study={study} project={project} />);

describe("CaseStudy", () => {
  it("is titled with the project's name and opens with the lede", () => {
    renderStudy();
    expect(screen.getByRole("heading", { level: 1, name: project.name })).toBeInTheDocument();
    expect(screen.getByText(study.lede)).toBeInTheDocument();
  });

  it("links back to the project's place on the Projects page", () => {
    renderStudy();
    expect(screen.getByRole("link", { name: "All projects" })).toHaveAttribute("href", `/projects#${project.slug}`);
  });

  it("lists the facts", () => {
    renderStudy();
    for (const fact of study.facts) {
      const label = screen.getByText(fact.label, { selector: "dt" });
      expect(within(label.parentElement!).getByText(fact.value)).toBeInTheDocument();
    }
  });

  it("shows the project's screenshot", () => {
    renderStudy();
    expect(screen.getByRole("img", { name: project.screenshot.alt })).toHaveAttribute("src", project.screenshot.src);
  });

  it("has a section for each part of the story, in order", () => {
    renderStudy();
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual(["What it is", "What it had to do", "How it's built, and why", "What that costs", "Tested and shipped"]);
  });

  it("lists what the app contains, its goals and its trade-offs", () => {
    renderStudy();
    for (const point of [...study.parts.items, ...study.goals, ...study.tradeoffs]) {
      expect(screen.getByText(point.title)).toBeInTheDocument();
      expect(screen.getByText(point.body)).toBeInTheDocument();
    }
  });

  it("gives every decision a heading and its paragraphs, in order", () => {
    renderStudy();
    const section = screen.getByRole("region", { name: "How it's built, and why" });
    const titles = within(section).getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(study.decisions.map((d) => d.title));
    for (const paragraph of study.decisions.flatMap((d) => d.body)) {
      expect(within(section).getByText(paragraph)).toBeInTheDocument();
    }
  });

  it("walks through the steps of a decision that has them", () => {
    renderStudy();
    const steps = study.decisions.flatMap((d) => d.steps ?? []);
    expect(steps.length).toBeGreaterThan(0);
    for (const step of steps) expect(screen.getByText(step.body)).toBeInTheDocument();
  });

  it("links each named file to the project's repository, in a new tab", () => {
    renderStudy();
    for (const file of study.decisions.flatMap((d) => d.files ?? [])) {
      const link = screen.getByRole("link", { name: `${file} on GitHub (opens in a new tab)` });
      expect(link).toHaveAttribute("href", `${project.repo}/blob/main/${file}`);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("lists the tools the project is built with", () => {
    renderStudy();
    for (const group of project.toolGroups) {
      const label = screen.getByText(group.label, { selector: "dt" });
      expect(within(label.parentElement!).getByText(group.tools.join(", "))).toBeInTheDocument();
    }
  });

  it("ends with links to the live app, the source and the other projects", () => {
    renderStudy();
    expect(screen.getByRole("link", { name: /^Open Mashle/ })).toHaveAttribute("href", project.live);
    expect(screen.getByRole("link", { name: /^Source for Mashle/ })).toHaveAttribute("href", project.repo);
    expect(screen.getByRole("link", { name: "See my other projects" })).toHaveAttribute("href", "/projects");
  });

  it("leaves out the live link for a project that isn't deployed", () => {
    render(<CaseStudy study={study} project={{ ...project, live: undefined }} />);
    expect(screen.queryByRole("link", { name: /^Open Mashle/ })).not.toBeInTheDocument();
  });
});
