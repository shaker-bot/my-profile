import { fireEvent, render, screen, within } from "@testing-library/react";
import Experience from "@/components/Experience";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

describe("Experience", () => {
  it("renders the Work experience heading", () => {
    render(<Experience />);
    expect(screen.getByRole("heading", { name: "Work experience", level: 2 })).toBeInTheDocument();
  });

  it("lists all five roles as tabs", () => {
    render(<Experience />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(5);
    expect(within(tabs[0]).getByText("Alarm.com")).toBeInTheDocument();
    expect(screen.getAllByText("Capital One").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("Extend")).toBeInTheDocument();
    expect(screen.getByText("Cloudreach")).toBeInTheDocument();
  });

  it("selects the current Alarm.com role by default", () => {
    render(<Experience />);
    expect(screen.getAllByRole("tab")[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByText(/Auth0 headless authentication flow/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Platform IAM/)).toBeInTheDocument();
    expect(screen.getAllByText(/04\/2026 – Present/).length).toBeGreaterThan(0);
  });

  it("shows another role's achievements and stack when its tab is clicked", () => {
    render(<Experience />);
    fireEvent.click(screen.getAllByRole("tab")[1]);
    expect(screen.getAllByRole("tab")[1]).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByText(/just-in-time AWS access/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/FastAPI/).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Auth0 headless authentication flow/i)).not.toBeInTheDocument();
  });

  it("moves between roles with the arrow keys", () => {
    render(<Experience />);
    const tabs = screen.getAllByRole("tab");
    fireEvent.keyDown(tabs[0], { key: "ArrowDown" });
    expect(screen.getAllByRole("tab")[1]).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getAllByRole("tab")[1], { key: "End" });
    expect(screen.getAllByRole("tab")[4]).toHaveAttribute("aria-selected", "true");
    expect(screen.getAllByText(/Cloud Custodian policies/i).length).toBeGreaterThan(0);
  });

  it("shows year ranges for each role", () => {
    render(<Experience />);
    expect(screen.getByText("2026 – Now")).toBeInTheDocument();
    expect(screen.getByText("2018 – 2019")).toBeInTheDocument();
  });
});
