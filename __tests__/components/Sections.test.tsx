import { render, screen, within } from "@testing-library/react";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import Impact from "@/components/Impact";
import About from "@/components/About";
import { experiences, outcomes, skillGroups, tenure, prettyPeriod, person } from "@/lib/profile";

describe("Experience", () => {
  it("renders the heading and every company in reading order", () => {
    render(<Experience />);
    expect(screen.getByRole("heading", { name: "Work experience", level: 2 })).toBeInTheDocument();
    const companies = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(companies).toEqual(experiences.map((e) => e.company));
  });

  it("marks only the current role", () => {
    render(<Experience />);
    expect(screen.getAllByText("Current role")).toHaveLength(1);
  });

  it("lists every achievement and the technologies", () => {
    render(<Experience />);
    expect(screen.getByText(/just-in-time AWS access feature/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Technologies used:/)).toHaveLength(
      experiences.filter((e) => e.technologies).length
    );
  });
});

describe("profile helpers", () => {
  it("computes tenure", () => {
    expect(tenure("09/2022 - 04/2025")).toBe("2 yrs 7 mo");
    expect(tenure("06/2018 - 03/2019")).toBe("9 mo");
    expect(tenure("04/2026 - Present", new Date(2027, 4))).toBe("1 yr 1 mo");
  });
  it("formats periods", () => {
    expect(prettyPeriod("07/2021 - 07/2022")).toBe("Jul 2021 – Jul 2022");
    expect(prettyPeriod("04/2026 - Present")).toBe("Apr 2026 – Now");
  });
});

describe("Impact", () => {
  it("offers every outcome as text, as a finished list", () => {
    render(<Impact />);
    for (const o of outcomes) expect(screen.getAllByText(o.line).length).toBeGreaterThan(0);
  });
});

describe("About", () => {
  it("shows the portrait and a link to hobbies", () => {
    render(<About />);
    expect(screen.getByRole("img", { name: /Abhishek Mathews/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /See my hobbies/ })).toHaveAttribute("href", "/hobbies");
  });
});

describe("Skills", () => {
  it("lists every group and skill", () => {
    render(<Skills />);
    expect(screen.getByRole("heading", { name: /Skills & tools/ })).toBeInTheDocument();
    for (const g of skillGroups) {
      expect(screen.getByText(g.title)).toBeInTheDocument();
      for (const s of g.skills) expect(screen.getByText(s)).toBeInTheDocument();
    }
  });
});

describe("Education", () => {
  it("renders degrees, GPAs and certifications", () => {
    render(<Education />);
    expect(screen.getByText("MS in Computer Science")).toBeInTheDocument();
    expect(screen.getByText("Georgia Institute of Technology")).toBeInTheDocument();
    expect(screen.getByText("3.71")).toBeInTheDocument();
    expect(screen.getByText("3.42")).toBeInTheDocument();
    const certs = screen.getByRole("list", { name: "Certifications" });
    expect(within(certs).getAllByRole("listitem")).toHaveLength(2);
  });
});

describe("Footer", () => {
  it("links every contact channel", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Send email" })).toHaveAttribute("href", `mailto:${person.email}`);
    expect(screen.getByRole("link", { name: "LinkedIn profile" })).toHaveAttribute("href", person.linkedin);
    expect(screen.getByRole("link", { name: "GitHub profile" })).toHaveAttribute("href", person.github);
    expect(screen.getByRole("link", { name: "Résumé PDF" })).toHaveAttribute("href", person.resume);
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeInTheDocument();
  });
});
