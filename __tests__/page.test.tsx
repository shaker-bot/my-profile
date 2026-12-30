import { render, screen } from "@testing-library/react";
import Home from "@/app/page";
import Navbar from "@/components/Navbar";
import SiteGate from "@/components/SiteGate";

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(() => "/"),
  useRouter: () => ({ push: jest.fn() }),
}));

/* The home page inside the same shell the root layout gives it. */
const renderSite = () =>
  render(
    <SiteGate>
      <Navbar />
      <Home />
    </SiteGate>
  );

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

// Mock next-themes (used by Navbar)
jest.mock("next-themes", () => ({
  useTheme: () => ({ theme: "light", setTheme: jest.fn() }),
}));

jest.mock("framer-motion", () => require("@/test-utils/motionMock"));

// Mock IntersectionObserver (not available in jsdom, used by Navbar)
(global as any).IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));

// Mock next/image
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ priority, fill, ...props }: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe("Home Page", () => {
  beforeEach(() => {
    sessionStorage.clear();
    document.documentElement.dataset.unlocked = "1";
    renderSite();
  });

  afterEach(() => {
    delete document.documentElement.dataset.unlocked;
  });

  it("renders the main element", () => {
    expect(document.querySelector("main")).toBeInTheDocument();
  });

  it("renders every section in order", () => {
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      "What the work changed",
      "Work experience",
      "Skills & expertise",
      "Education",
      "Off the clock",
      "Let's connect",
    ]);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("AbhishekMathews");
  });
});

describe("Home Page before unlocking", () => {
  it("shows the terminal first", () => {
    sessionStorage.clear();
    delete document.documentElement.dataset.unlocked;
    renderSite();
    expect(screen.getByText("Hello, I'm Abhishek Mathews.")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });
});
