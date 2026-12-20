import { act, fireEvent, render, screen } from "@testing-library/react";
import Home from "@/app/page";
import { UNLOCK_KEY } from "@/components/SiteLock";

const input = () => screen.getByLabelText("Type a terminal command") as HTMLInputElement;
const type = (cmd: string) => {
  fireEvent.change(input(), { target: { value: cmd } });
  fireEvent.keyDown(input(), { key: "Enter" });
};

beforeEach(() => {
  jest.useFakeTimers();
  sessionStorage.clear();
  document.documentElement.removeAttribute("data-unlocked");
});
afterEach(() => jest.useRealTimers());

function renderAndFinishTyping() {
  render(<Home />);
  // The welcome types one character per timer tick; let React flush between ticks.
  for (let i = 0; i < 150; i++) {
    act(() => {
      jest.advanceTimersByTime(60);
    });
  }
}

describe("Terminal gate", () => {
  it("greets the visitor and suggests help", () => {
    renderAndFinishTyping();
    expect(screen.getByRole("dialog", { name: "Welcome terminal" })).toBeInTheDocument();
    expect(screen.getByText(/Hello, and welcome/)).toBeInTheDocument();
    expect(screen.getByText(/to see what you can do here/)).toBeInTheDocument();
  });

  it("keeps the site inert and unscrollable while locked", () => {
    renderAndFinishTyping();
    expect(document.getElementById("site")!.inert).toBe(true);
    expect(document.documentElement.style.overflow).toBe("hidden");
  });

  it("lists commands on help", () => {
    renderAndFinishTyping();
    type("help");
    expect(screen.getByText(/list these commands/)).toBeInTheDocument();
    expect(screen.getByText(/enter the site/)).toBeInTheDocument();
  });

  it("answers unknown commands helpfully", () => {
    renderAndFinishTyping();
    type("rm -rf /");
    expect(screen.getByText(/command not found: rm/)).toBeInTheDocument();
  });

  it("tab-completes a command", () => {
    renderAndFinishTyping();
    fireEvent.change(input(), { target: { value: "unl" } });
    fireEvent.keyDown(input(), { key: "Tab" });
    expect(input().value).toBe("unlock");
  });

  it("unlocks the site, remembers it, and docks the terminal into the hero", () => {
    renderAndFinishTyping();
    type("unlock");
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole("dialog", { name: "Welcome terminal" })).not.toBeInTheDocument();
    expect(sessionStorage.getItem(UNLOCK_KEY)).toBe("1");
    expect(document.getElementById("site")!.inert).toBe(false);
    expect(screen.getByText(/Unlocked. Welcome in/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeInTheDocument();
  });

  it("offers no shortcut around the instructions", () => {
    renderAndFinishTyping();
    expect(screen.queryByRole("button", { name: /Open the site/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "help" })).not.toBeInTheDocument();
  });

  it("keeps a discreet skip link for phones and screen readers", () => {
    renderAndFinishTyping();
    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("skips the gate when already unlocked this session", () => {
    sessionStorage.setItem(UNLOCK_KEY, "1");
    render(<Home />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText(/senior software engineer, McLean/)).toBeInTheDocument();
  });
});

describe("Home page", () => {
  it("renders every section and the primary nav", () => {
    sessionStorage.setItem(UNLOCK_KEY, "1");
    render(<Home />);
    expect(screen.getByRole("navigation", { name: "Primary" })).toBeInTheDocument();
    for (const name of ["Work experience", "Skills & tools", "Education"]) {
      expect(screen.getByRole("heading", { name, level: 2 })).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: /download résumé/i })).toHaveAttribute(
      "href",
      expect.stringContaining("blob.vercel-storage.com")
    );
    expect(screen.getByRole("link", { name: "Hobbies" })).toHaveAttribute("href", "/hobbies");
    expect(screen.getAllByRole("button", { name: /toggle dark mode/i }).length).toBeGreaterThan(0);
  });
});
