import { mockSetTheme } from "../mocks";
import { render, screen, fireEvent } from "@testing-library/react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";

describe("Navbar", () => {
  it("puts the name in the middle as the home link", () => {
    render(<Navbar />);
    expect(screen.getByRole("link", { name: "Abhishek Mathews" })).toHaveAttribute("rel", "home");
  });
  it("uses in-page anchors on the home page", () => {
    render(<Navbar />);
    expect(screen.getAllByRole("link", { name: "Experience" })[0]).toHaveAttribute("href", "#experience");
    expect(screen.getAllByRole("link", { name: "Hobbies" })[0]).toHaveAttribute("href", "/hobbies");
  });
  it("points anchors back home from other pages", () => {
    (usePathname as jest.Mock).mockReturnValueOnce("/hobbies");
    render(<Navbar />);
    expect(screen.getAllByRole("link", { name: "Skills" })[0]).toHaveAttribute("href", "/#skills");
  });
  it("toggles the theme", () => {
    render(<Navbar />);
    fireEvent.click(screen.getByRole("button", { name: /toggle dark mode/i }));
    expect(mockSetTheme).toHaveBeenCalledWith("dark");
  });
  it("opens the mobile menu", () => {
    render(<Navbar />);
    const btn = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
  });
});
