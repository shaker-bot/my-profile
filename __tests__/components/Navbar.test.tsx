import { render, screen, fireEvent, act } from "@testing-library/react";
import Navbar from "@/components/Navbar";
import SiteGate from "@/components/SiteGate";

const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
  useRouter: () => ({ push: mockPush }),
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

  it("renders the logo as a link to the home page", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Abhishek Mathews, home" })).toHaveAttribute("href", "/");
  });

  it("renders the section links", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("href", "/#experience");
    expect(screen.getByRole("link", { name: "Skills" })).toHaveAttribute("href", "/#skills");
    expect(screen.getByRole("link", { name: "Education" })).toHaveAttribute("href", "/#education");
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

  it("scrolls to the top, without leaving, when the logo is clicked", () => {
    render(<Navbar />);
    const logo = screen.getByRole("link", { name: "Abhishek Mathews, home" });
    const notPrevented = fireEvent.click(logo);
    expect(window.scrollTo).toHaveBeenCalled();
    expect(notPrevented).toBe(false);
  });

  it("scrolls to the experience section, without leaving, when Experience is clicked", () => {
    render(<><Navbar /><section id="experience" /></>);
    const notPrevented = fireEvent.click(screen.getByRole("link", { name: "Experience" }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    expect(notPrevented).toBe(false);
  });

  it("highlights the section under the reader and drops it when the reader leaves", () => {
    const callbacks = new Map<Element, (entries: { isIntersecting: boolean }[]) => void>();
    (global as any).IntersectionObserver = jest.fn().mockImplementation((cb) => ({
      observe: (el: Element) => callbacks.set(el, cb),
      unobserve: jest.fn(),
      disconnect: jest.fn(),
    }));
    render(<><Navbar /><section id="experience" /><section id="skills" /></>);
    const fire = (id: string, isIntersecting: boolean) =>
      act(() => callbacks.get(document.getElementById(id)!)!([{ isIntersecting }]));

    fire("experience", true);
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("aria-current", "location");

    // Moving on to the next section hands the highlight over.
    fire("skills", true);
    fire("experience", false);
    expect(screen.getByRole("link", { name: "Experience" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("link", { name: "Skills" })).toHaveAttribute("aria-current", "location");

    // Scrolling out of every section leaves nothing highlighted.
    fire("skills", false);
    expect(screen.getByRole("link", { name: "Skills" })).not.toHaveAttribute("aria-current");
  });

  it("lists the same five items in the same order on every page", () => {
    const labels = () =>
      screen.getAllByRole("link").filter((a) => a.closest("ul")).map((a) => a.textContent);
    const expected = ["Experience", "Skills", "Education", "Projects", "Hobbies"];

    const { unmount } = render(<Navbar />);
    expect(labels()).toEqual(expected);
    unmount();

    for (const path of ["/projects", "/hobbies"]) {
      usePathname.mockReturnValue(path);
      const view = render(<Navbar />);
      expect(labels()).toEqual(expected);
      view.unmount();
    }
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

  it("keeps Projects marked as the current page on a project's case study", () => {
    usePathname.mockReturnValue("/projects/mashle");
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Hobbies" })).not.toHaveAttribute("aria-current");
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

  it("keeps the terminal button, which goes home to open the terminal", () => {
    render(<SiteGate><Navbar /></SiteGate>);
    fireEvent.click(screen.getByRole("button", { name: "Open the terminal" }));
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("lets the logo and section links navigate home instead of scrolling", () => {
    render(<Navbar />);
    expect(fireEvent.click(screen.getByRole("link", { name: "Abhishek Mathews, home" }))).toBe(true);
    expect(fireEvent.click(screen.getByRole("link", { name: "Experience" }))).toBe(true);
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
