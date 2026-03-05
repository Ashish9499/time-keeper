import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import StatusBadge from "@/components/StatusBadge";

describe("StatusBadge", () => {
  it("renders COMPLETED for completed status", () => {
    render(<StatusBadge status="completed" />);
    expect(screen.getByText("COMPLETED")).toBeDefined();
  });

  it("renders INCOMPLETE for incomplete status", () => {
    render(<StatusBadge status="incomplete" />);
    expect(screen.getByText("INCOMPLETE")).toBeDefined();
  });

  it("renders MISSING for missing status", () => {
    render(<StatusBadge status="missing" />);
    expect(screen.getByText("MISSING")).toBeDefined();
  });
});
