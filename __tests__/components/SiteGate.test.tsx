import { act, fireEvent, render, screen } from "@testing-library/react";
import SiteGate from "@/components/SiteGate";

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
  useRouter: () => ({ push: mockPush }),
}));

const { usePathname } = require("next/navigation");

// A new element each time, so a rerender is never skipped as unchanged.
const gatedSite = () => (
  <SiteGate>
    <main>
      <h2>Site content</h2>
    </main>
  </SiteGate>
);

function renderGate() {
  return render(
    <SiteGate>
      <main>
        <h2>Site content</h2>
      </main>
    </SiteGate>
  );
}

const typeCommand = (cmd: string) => {
  const input = screen.getByLabelText(/type a command/i);
  fireEvent.change(input, { target: { value: cmd } });
  fireEvent.keyDown(input, { key: "Enter" });
};

describe("SiteGate terminal", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    sessionStorage.clear();
    delete document.documentElement.dataset.unlocked;
    usePathname.mockReturnValue("/");
    mockPush.mockClear();
  });
  afterEach(() => jest.useRealTimers());

  it("greets the visitor and suggests help", () => {
    renderGate();
    expect(screen.getByText("Hello, I'm Abhishek Mathews.")).toBeInTheDocument();
    expect(screen.getByText(/to see what you can do here/)).toBeInTheDocument();
  });

  it("hides the site from assistive tech while locked", () => {
    renderGate();
    expect(screen.queryByRole("heading", { name: "Site content" })).not.toBeInTheDocument();
  });

  it("lists commands on help", () => {
    renderGate();
    typeCommand("help");
    expect(screen.getByText("Available commands:")).toBeInTheDocument();
    expect(screen.getByText("Unlock the site. Try: open experience, open projects")).toBeInTheDocument();
  });

  it("answers unknown commands with a pointer to help", () => {
    renderGate();
    typeCommand("rm");
    expect(screen.getByText(/command not found: rm/)).toBeInTheDocument();
  });

  it("prints contact links", () => {
    renderGate();
    typeCommand("contact");
    expect(screen.getByRole("link", { name: "abhishekd.mathews@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:abhishekd.mathews@gmail.com"
    );
  });

  it("lists side projects with their links", () => {
    renderGate();
    typeCommand("projects");
    expect(screen.getByText("Dawa")).toBeInTheDocument();
    expect(screen.getByText("Mashle")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "mashle-nu.vercel.app" })).toHaveAttribute("href", "https://mashle-nu.vercel.app");
    expect(screen.getByText("Noidisbo")).toBeInTheDocument();
    expect(screen.getByText("Blood Boy")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "source" })).toHaveLength(4);
  });

  it("lists hobbies without placeholder entries", () => {
    renderGate();
    typeCommand("hobbies");
    expect(screen.getByText(/League of Legends \(playing\)/)).toBeInTheDocument();
    expect(screen.queryByText(/Book Title/)).not.toBeInTheDocument();
  });

  it("lists projects and hobbies in help", () => {
    renderGate();
    typeCommand("help");
    expect(screen.getByText("Side projects I'm building")).toBeInTheDocument();
    expect(screen.getByText("What I do off the clock")).toBeInTheDocument();
  });

  it("clears the screen", () => {
    renderGate();
    typeCommand("help");
    typeCommand("clear");
    expect(screen.queryByText("Available commands:")).not.toBeInTheDocument();
  });

  it("completes a command with Tab", () => {
    renderGate();
    const input = screen.getByLabelText(/type a command/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "who" } });
    fireEvent.keyDown(input, { key: "Tab" });
    expect(input.value).toBe("whoami");
  });

  it("unlocks the site on open and remembers it for the session", () => {
    renderGate();
    typeCommand("open");
    act(() => jest.runAllTimers());
    expect(screen.getByRole("heading", { name: "Site content" })).toBeInTheDocument();
    expect(screen.queryByLabelText(/type a command/i)).not.toBeInTheDocument();
    expect(sessionStorage.getItem("am-unlocked")).toBe("1");
  });

  it("asks for \"help\" with no command shortcut buttons", () => {
    renderGate();
    expect(screen.getByText('"help"')).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /open the site/i })).not.toBeInTheDocument();
  });

  it("offers a discreet Skip intro control", () => {
    renderGate();
    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));
    act(() => jest.runAllTimers());
    expect(screen.getByRole("heading", { name: "Site content" })).toBeInTheDocument();
  });

  it("skips the terminal when already unlocked this session", () => {
    document.documentElement.dataset.unlocked = "1";
    renderGate();
    expect(screen.getByRole("heading", { name: "Site content" })).toBeInTheDocument();
  });

  it("makes the site inert only while the terminal is in the way", () => {
    const site = () => screen.getByText("Site content").closest("main")!.parentElement as HTMLElement & { inert?: boolean };

    renderGate();
    expect(site().inert).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));
    act(() => jest.runAllTimers());
    expect(site().inert).toBe(false);
  });

  it("never makes an already unlocked site inert", () => {
    document.documentElement.dataset.unlocked = "1";
    const inertValues: boolean[] = [];
    const original = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "inert");
    Object.defineProperty(HTMLElement.prototype, "inert", {
      configurable: true,
      set(value: boolean) {
        inertValues.push(value);
      },
      get() {
        return inertValues[inertValues.length - 1] ?? false;
      },
    });
    try {
      renderGate();
    } finally {
      if (original) Object.defineProperty(HTMLElement.prototype, "inert", original);
      else delete (HTMLElement.prototype as { inert?: boolean }).inert;
    }
    expect(inertValues.length).toBeGreaterThan(0);
    expect(inertValues).not.toContain(true);
  });

  it("goes to another page from the terminal without reloading the site", () => {
    renderGate();
    typeCommand("open projects");
    act(() => jest.runAllTimers());
    expect(mockPush).toHaveBeenCalledWith("/projects");
    expect(sessionStorage.getItem("am-unlocked")).toBe("1");
    expect(screen.queryByLabelText(/type a command/i)).not.toBeInTheDocument();
  });
});

describe("SiteGate across pages", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    sessionStorage.clear();
    delete document.documentElement.dataset.unlocked;
    usePathname.mockReturnValue("/");
  });
  afterEach(() => jest.useRealTimers());

  const goTo = (rerender: (ui: React.ReactElement) => void, path: string) => {
    usePathname.mockReturnValue(path);
    rerender(gatedSite());
  };

  it("does not bring the terminal back after a visit to another page", () => {
    const { rerender } = render(gatedSite());
    fireEvent.click(screen.getByRole("button", { name: "Skip intro" }));
    act(() => jest.runAllTimers());

    goTo(rerender, "/projects");
    goTo(rerender, "/");

    expect(screen.queryByText("Hello, I'm Abhishek Mathews.")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Skip intro" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Site content" })).toBeInTheDocument();
  });

  it("never covers a page other than the home page", () => {
    usePathname.mockReturnValue("/hobbies");
    render(gatedSite());
    expect(screen.queryByRole("button", { name: "Skip intro" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Site content" })).toBeInTheDocument();
  });

  it("still greets a visitor who reaches the home page from another page first", () => {
    usePathname.mockReturnValue("/hobbies");
    const { rerender } = render(gatedSite());
    goTo(rerender, "/");
    expect(screen.getByRole("button", { name: "Skip intro" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Site content" })).not.toBeInTheDocument();
  });
});
