import { mockSetTheme } from "../mocks";
import { render, screen, fireEvent, act } from "@testing-library/react";
import Terminal, { UNLOCK_KEY } from "@/components/Terminal";

const type = (cmd: string) => {
  const input = screen.getByLabelText("Type a command");
  fireEvent.change(input, { target: { value: cmd } });
  fireEvent.keyDown(input, { key: "Enter" });
};

beforeEach(() => {
  jest.useFakeTimers();
  sessionStorage.clear();
  document.documentElement.removeAttribute("data-unlocked");
  document.documentElement.removeAttribute("data-skip-intro");
  document.body.innerHTML = "";
});
afterEach(() => jest.useRealTimers());

describe("Terminal", () => {
  it("greets the visitor and suggests help", () => {
    render(<Terminal />);
    for (let i = 0; i < 200; i++) act(() => jest.advanceTimersByTime(50));
    expect(screen.getByText(/Hello, I'm Abhishek Mathews\./)).toBeInTheDocument();
    expect(screen.getByText(/Type "help" to see the commands/)).toBeInTheDocument();
  });

  it("lists commands on help", () => {
    render(<Terminal />);
    type("help");
    expect(screen.getByText(/open \[section\]/)).toBeInTheDocument();
  });

  it("answers unknown commands", () => {
    render(<Terminal />);
    type("rm -rf");
    expect(screen.getByText(/command not found: rm/)).toBeInTheDocument();
  });

  it("prints experience from the shared content", () => {
    render(<Terminal />);
    type("experience");
    expect(screen.getByText(/Alarm\.com, Platform IAM/)).toBeInTheDocument();
  });

  it("switches theme", () => {
    render(<Terminal />);
    type("theme");
    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });

  it("unlocks the site on open and remembers it", () => {
    const site = document.createElement("div");
    site.id = "site";
    document.body.appendChild(site);
    render(<Terminal />);
    expect(site).toHaveAttribute("inert");
    type("open");
    expect(sessionStorage.getItem(UNLOCK_KEY)).toBe("1");
    expect(site).not.toHaveAttribute("inert");
    expect(document.documentElement).toHaveAttribute("data-unlocked");
    act(() => jest.advanceTimersByTime(1000));
    expect(screen.queryByLabelText("Type a command")).toBeNull();
  });

  it("rejects an unknown section", () => {
    render(<Terminal />);
    type("open nowhere");
    expect(screen.getByText(/No section called nowhere/)).toBeInTheDocument();
  });

  it("skip intro unlocks too", () => {
    render(<Terminal />);
    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));
    expect(sessionStorage.getItem(UNLOCK_KEY)).toBe("1");
  });

  it("does not mount when already unlocked", () => {
    document.documentElement.setAttribute("data-skip-intro", "");
    render(<Terminal />);
    expect(screen.queryByLabelText("Type a command")).toBeNull();
  });
});
