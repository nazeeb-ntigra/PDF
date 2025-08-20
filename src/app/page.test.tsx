import { render, screen } from "@testing-library/react";
import Login from "./login";

describe("Login Page", () => {
  it("renders the login form and all key elements", () => {
    render(<Login />);
    // Logo
    expect(screen.getByAltText(/psmmc logo/i)).toBeInTheDocument();
    // Heading
    expect(screen.getByRole("heading", { name: /welcome to rcm portal/i })).toBeInTheDocument();
    // Username field
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    // Password field
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    // Sign In button
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
    // Illustration (only visible on md+ screens, but should be in DOM)
    expect(screen.getByAltText(/meeting illustration/i)).toBeInTheDocument();
  });
}); 