import { render, screen } from "@testing-library/react";
import Skills from "@/components/Skills";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("Skills", () => {
  it("renders the heading", () => {
    render(<Skills />);
    expect(screen.getByRole("heading", { name: /skills & expertise/i })).toBeInTheDocument();
  });

  it.each([
    ["Programming languages", ["Python", "TypeScript", "Java", "Golang"]],
    ["Cloud platforms", ["Amazon Web Services (AWS)"]],
    ["DevOps tools", ["AWS CDK", "Terraform", "Jenkins", "Docker", "Kubernetes"]],
    ["Developer tools", ["GitHub", "Cursor", "GitHub Copilot", "Claude Code"]],
    ["Databases", ["DynamoDB", "MongoDB", "PostgreSQL", "MySQL"]],
  ])("renders the %s group", (title, skills) => {
    render(<Skills />);
    expect(screen.getByText(title)).toBeInTheDocument();
    for (const s of skills) expect(screen.getByText(s)).toBeInTheDocument();
  });
});
