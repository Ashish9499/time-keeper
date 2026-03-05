import { describe, it, expect } from "vitest";
import { mockTimesheets } from "@/data/mockTimesheets";

describe("Mock Timesheets Data", () => {
  it("has 5 timesheet entries", () => {
    expect(mockTimesheets).toHaveLength(5);
  });

  it("each entry has required fields", () => {
    mockTimesheets.forEach((ts) => {
      expect(ts).toHaveProperty("id");
      expect(ts).toHaveProperty("weekNumber");
      expect(ts).toHaveProperty("dateRange");
      expect(ts).toHaveProperty("status");
      expect(ts).toHaveProperty("entries");
      expect(["completed", "incomplete", "missing"]).toContain(ts.status);
    });
  });

  it("week numbers are sequential", () => {
    const weeks = mockTimesheets.map((t) => t.weekNumber);
    expect(weeks).toEqual([1, 2, 3, 4, 5]);
  });
});
