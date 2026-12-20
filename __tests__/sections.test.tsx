import "./mocks";
import { render, screen, within } from "@testing-library/react";
import Hero from "@/components/Hero";
import Outcomes from "@/components/Outcomes";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import { experiences, person } from "@/lib/content";

describe("Hero", () => {
  it("states the offer as the h1", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/cloud platforms and sign-in systems/i);
  });
  it("links the résumé PDF in a new tab", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /download résumé/i });
    expect(link).toHaveAttribute("href", person.resume);
    expect(link).toHaveAttribute("target", "_blank");
  });
  it("mentions experience and base", () => {
    render(<Hero />);
    expect(screen.getByText(/8\+ years of experience/i)).toBeInTheDocument();
  });
  it("shows the portrait", () => {
    render(<Hero />);
    expect(screen.getByRole("img", { name: /abhishek mathews/i })).toBeInTheDocument();
  });
});

describe("Outcomes", () => {
  it("shows the three figures", () => {
    render(<Outcomes />);
    ["50%", "40%", "20%"].forEach((f) => expect(screen.getByText(f)).toBeInTheDocument());
  });
});

describe("Experience", () => {
  it("lists every role with an anchor id", () => {
    const { container } = render(<Experience />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(experiences.length);
    experiences.forEach((e) => expect(container.querySelector(`#${e.id}`)).not.toBeNull());
  });
  it("marks the current role", () => {
    render(<Experience />);
    expect(screen.getAllByText("Current role")).toHaveLength(1);
  });
  it("formats periods", () => {
    render(<Experience />);
    expect(screen.getByText(/Sep 2022 – Apr 2025/)).toBeInTheDocument();
  });
});

describe("Skills", () => {
  it("renders each category as a term", () => {
    render(<Skills />);
    expect(screen.getByText("Languages")).toBeInTheDocument();
    expect(screen.getByText(/Python, TypeScript, Java, Golang/)).toBeInTheDocument();
  });
});

describe("Education", () => {
  it("shows both degrees and certifications", () => {
    render(<Education />);
    expect(screen.getByText("MS in Computer Science")).toBeInTheDocument();
    expect(screen.getByText("BS in Computer Science")).toBeInTheDocument();
    const certs = screen.getByRole("list", { name: /certifications/i });
    expect(within(certs).getAllByRole("listitem")).toHaveLength(2);
  });
});

describe("Footer", () => {
  it("links email, LinkedIn and GitHub", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: person.email })).toHaveAttribute("href", `mailto:${person.email}`);
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", person.linkedin);
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute("href", person.github);
  });
});
