import "@testing-library/jest-dom";

// Mock window.scrollTo (not implemented in jsdom)
Object.defineProperty(window, "scrollTo", { value: jest.fn(), writable: true });

// Mock scrollIntoView (not implemented in jsdom)
Element.prototype.scrollIntoView = jest.fn();

// Mock window.matchMedia (not implemented in jsdom)
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Shared module mocks for every suite
jest.mock("next/navigation", () => ({ usePathname: jest.fn(() => "/") }));
jest.mock("next-themes", () => {
  const setTheme = jest.fn();
  return {
    useTheme: () => ({ theme: "light", resolvedTheme: "light", setTheme }),
    ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
  };
});
jest.mock("next/image", () => ({
  __esModule: true,
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  default: ({ priority, fill, ...props }: Record<string, unknown>) => require("react").createElement("img", props),
}));

(global as any).IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}));
