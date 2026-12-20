import "../mocks";
import { render, screen, fireEvent } from "@testing-library/react";
import Hobbies from "@/components/Hobbies";

describe("Hobbies", () => {
  it("lists hobbies and opens one", () => {
    render(<Hobbies />);
    expect(screen.getByRole("heading", { level: 1, name: /beyond the code/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /read more about video games/i }));
    expect(screen.getByText("League of Legends")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /back to all hobbies/i }));
  });
});
