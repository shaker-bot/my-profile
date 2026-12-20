import { render, screen } from "@testing-library/react";
import Education from "@/components/Education";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("Education", () => {
  it("renders the Education and Certifications headings", () => {
    render(<Education />);
    expect(screen.getByRole("heading", { name: "Education", level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Certifications" })).toBeInTheDocument();
  });

  it("renders both degrees with schools, dates and GPAs", () => {
    render(<Education />);
    expect(screen.getByText("MS in Computer Science")).toBeInTheDocument();
    expect(screen.getByText("BS in Computer Science")).toBeInTheDocument();
    expect(screen.getByText("Georgia Institute of Technology")).toBeInTheDocument();
    expect(screen.getByText("George Mason University")).toBeInTheDocument();
    expect(screen.getByText("08/2017 – 08/2022")).toBeInTheDocument();
    expect(screen.getByText("08/2013 – 05/2017")).toBeInTheDocument();
    expect(screen.getByText("3.71")).toBeInTheDocument();
    expect(screen.getByText("3.42")).toBeInTheDocument();
  });

  it("renders both AWS certifications", () => {
    render(<Education />);
    expect(screen.getByText("Certified Solutions Architect Associate")).toBeInTheDocument();
    expect(screen.getByText("Certified SysOps Associate")).toBeInTheDocument();
    expect(screen.getAllByText("AWS")).toHaveLength(2);
  });
});
