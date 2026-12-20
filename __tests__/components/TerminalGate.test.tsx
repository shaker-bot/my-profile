import { act, fireEvent, render, screen } from "@testing-library/react";
import TerminalGate from "@/components/TerminalGate";

const mockSetTheme = jest.fn();
jest.mock("next-themes", () => ({
  useTheme: () => ({ theme: "dark", setTheme: mockSetTheme }),
}));

function setup() {
  window.sessionStorage.clear();
  window.history.replaceState(null, "", "/");
  render(
    <TerminalGate>
      <p>site content</p>
    </TerminalGate>
  );
  const input = screen.getByLabelText("Type a command") as HTMLInputElement;
  const gate = () => document.querySelector("[data-locked]")!;
  const type = (cmd: string) => {
    fireEvent.change(input, { target: { value: cmd } });
    fireEvent.keyDown(input, { key: "Enter" });
  };
  return { input, gate, type };
}

beforeAll(() => {
  (global as any).requestAnimationFrame = (cb: FrameRequestCallback) => {
    cb(0);
    return 0;
  };
});

describe("TerminalGate", () => {
  beforeEach(() => mockSetTheme.mockClear());

  it("starts locked and suggests help", () => {
    const { gate } = setup();
    expect(gate()).toHaveAttribute("data-locked", "true");
    expect(screen.getByText(/Type "help" to see the commands/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /enter site/i })).not.toBeInTheDocument();
  });

  it("offers a skip intro link for phones and screen readers", () => {
    const { gate } = setup();
    fireEvent.click(screen.getByRole("button", { name: "skip intro" }));
    expect(gate()).toHaveAttribute("data-locked", "false");
  });

  it("lists commands on help", () => {
    const { type } = setup();
    type("help");
    expect(screen.getByText("Commands you can run here:")).toBeInTheDocument();
    expect(screen.getByText("open the full site")).toBeInTheDocument();
  });

  it("unlocks the site on unlock and remembers it for the session", () => {
    const { type, gate } = setup();
    type("unlock");
    expect(gate()).toHaveAttribute("data-locked", "false");
    expect(screen.getByText("Access granted.")).toBeInTheDocument();
    expect(window.sessionStorage.getItem("am-terminal-unlocked")).toBe("1");
  });

  it("unlocks and jumps to a section by name", () => {
    const { type, gate } = setup();
    type("skills");
    expect(gate()).toHaveAttribute("data-locked", "false");
  });

  it("unlocks from the unlock command in the help list", () => {
    const { gate, type } = setup();
    type("help");
    fireEvent.click(screen.getByRole("button", { name: "unlock" }));
    expect(gate()).toHaveAttribute("data-locked", "false");
  });

  it("reports unknown commands", () => {
    const { type } = setup();
    type("rm -rf /");
    expect(screen.getByText(/command not found: rm/)).toBeInTheDocument();
  });

  it("switches theme", () => {
    const { type } = setup();
    type("theme light");
    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  it("clears the screen", () => {
    const { type } = setup();
    type("whoami");
    expect(screen.getByText(/Currently on/)).toBeInTheDocument();
    type("clear");
    expect(screen.queryByText(/Currently on/)).not.toBeInTheDocument();
  });

  it("completes a command with Tab and recalls history with ArrowUp", () => {
    const { input, type } = setup();
    fireEvent.change(input, { target: { value: "who" } });
    fireEvent.keyDown(input, { key: "Tab" });
    expect(input.value).toBe("whoami");
    type("whoami");
    act(() => {
      fireEvent.keyDown(input, { key: "ArrowUp" });
    });
    expect(input.value).toBe("whoami");
  });
});
