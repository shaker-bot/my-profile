import { render, screen } from "@testing-library/react";
import Hero from "@/components/Hero";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("Hero", () => {
  it("renders the full name as the page heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("AbhishekMathews");
  });

  it("renders the current role", () => {
    render(<Hero />);
    expect(screen.getByText(/Senior Software Engineer at Alarm.com/)).toBeInTheDocument();
  });

  it("renders the portrait", () => {
    render(<Hero />);
    expect(screen.getByAltText("Abhishek Mathews")).toBeInTheDocument();
  });

  it("renders the bio", () => {
    render(<Hero />);
    expect(screen.getByText(/8\+ years of experience/i)).toBeInTheDocument();
  });

  it("renders contact links", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:abhishekd.mathews@gmail.com");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://linkedin.com/in/mathewsabhishek");
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/shaker-bot");
    expect(screen.getByText("McLean, VA")).toBeInTheDocument();
  });

  it("does not render a phone number", () => {
    render(<Hero />);
    expect(screen.queryByText(/\(\d{3}\)|\d{3}-\d{3}-\d{4}/)).not.toBeInTheDocument();
  });

  it("renders the resume download linking to Vercel Blob", () => {
    render(<Hero />);
    const link = screen.getByRole("link", { name: /download resume/i });
    expect(link).toHaveAttribute("href", expect.stringMatching(/blob\.vercel-storage\.com/));
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("renders the View my work button", () => {
    render(<Hero />);
    expect(screen.getByRole("button", { name: /view my work/i })).toBeInTheDocument();
  });
});
