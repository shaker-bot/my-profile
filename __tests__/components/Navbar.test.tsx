import { render, screen, fireEvent, act } from "@testing-library/react";
import Navbar from "@/components/Navbar";
import SiteGate from "@/components/SiteGate";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
  useRouter: () => ({ push: jest.fn() }),
}));

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

(global as any).IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

const { usePathname } = require("next/navigation");

describe("Navbar – home page (/)", () => {
  beforeEach(() => usePathname.mockReturnValue("/"));

  it("renders the AM monogram", () => {
    render(<Navbar />);
    expect(screen.getByRole("button", { name: "AM" })).toBeInTheDocument();
  });

  it("renders section navigation buttons", () => {
    render(<Navbar />);
    expect(screen.getAllByRole("button", { name: "Experience" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "Skills" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "Education" }).length).toBeGreaterThan(0);
  });

  it("renders the Hobbies page link", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Hobbies" })).toHaveAttribute("href", "/hobbies");
  });

  it("renders the Projects page link", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
  });

  it("marks the Projects link as the current page on /projects", () => {
    usePathname.mockReturnValue("/projects");
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Hobbies" })).not.toHaveAttribute("aria-current");
  });

  it("scrolls to top when AM is clicked", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "AM" }));
    expect(window.scrollTo).toHaveBeenCalled();
  });

  it("scrolls to the experience section when Experience is clicked", () => {
    render(<><Navbar /><section id="experience" /></>);
    fireEvent.click(screen.getAllByRole("button", { name: "Experience" })[0]);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it("turns into a glass bar after scrolling", () => {
    const { container } = render(<Navbar />);
    const bar = container.querySelector("nav > div")!;
    expect(bar.className).not.toContain("glass");
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 30, writable: true });
      fireEvent.scroll(window);
    });
    expect(bar.className).toContain("glass");
  });

  it("opens the mobile menu", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("dialog", { name: "Site navigation" })).toBeInTheDocument();
  });

  it("closes the mobile menu when the page changes under it", () => {
    const { rerender } = render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("dialog", { name: "Site navigation" })).toBeInTheDocument();

    usePathname.mockReturnValue("/projects");
    rerender(<Navbar />);
    expect(screen.queryByRole("dialog", { name: "Site navigation" })).not.toBeInTheDocument();
  });

  it("offers a terminal button only behind the gate", () => {
    const { unmount } = render(<Navbar />);
    expect(screen.queryByRole("button", { name: "Open the terminal" })).not.toBeInTheDocument();
    unmount();
    render(<SiteGate><Navbar /></SiteGate>);
    expect(screen.getByRole("button", { name: "Open the terminal", hidden: true })).toBeInTheDocument();
  });
});

describe("Navbar – hobbies page (/hobbies)", () => {
  beforeEach(() => usePathname.mockReturnValue("/hobbies"));

  it("has no terminal button, since the terminal belongs to the home page", () => {
    render(<SiteGate><Navbar /></SiteGate>);
    expect(screen.queryByRole("button", { name: "Open the terminal" })).not.toBeInTheDocument();
  });

  it("renders section links pointing to home page sections", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("href", "/#experience");
  });

  it("marks the Hobbies link as the current page", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Hobbies" })).toHaveAttribute("aria-current", "page");
  });
});
