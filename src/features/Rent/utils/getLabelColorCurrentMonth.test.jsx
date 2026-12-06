import { getLabelColorCurrentMonth } from "features/Rent/utils/getLabelColorCurrentMonth";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("test getLabelColorCurrentMonth function", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("when rent is paid", () => {
    it("returns success regardless of grace period or start date", () => {
      vi.setSystemTime(new Date("2026-03-15"));

      const result = getLabelColorCurrentMonth(
        "2026-01-01",
        { status: "complete" },
        3,
      );

      expect(result.color).toBe("success");
      expect(result.label).toBe("Paid");
    });

    it("is case insensitive", () => {
      vi.setSystemTime(new Date("2026-03-15"));

      const result = getLabelColorCurrentMonth(
        "2026-01-01",
        { status: "CompleTe" },
        3,
      );

      expect(result.color).toBe("success");
      expect(result.label).toBe("Paid");
    });
  });

  describe("when rent is unpaid", () => {
    it("returns 'Past due' if after grace period", () => {
      // March 10th, grace = 3 → grace ends March 4
      vi.setSystemTime(new Date("2026-03-10"));

      const result = getLabelColorCurrentMonth(
        "2026-01-01",
        { status: "unpaid" },
        3,
      );

      expect(result.color).toBe("error");
      expect(result.label).toBe("Past due");
    });

    it("returns 'Grace Period' if within grace period", () => {
      // March 2nd, grace = 5 → still within
      vi.setSystemTime(new Date("2026-03-02"));

      const result = getLabelColorCurrentMonth(
        "2026-01-01",
        { status: "unpaid" },
        5,
      );

      expect(result.color).toBe("secondary");
      expect(result.label).toBe("Grace Period");
    });

    it("boundary: exactly on grace day is NOT past due", () => {
      // grace = 3 → boundary March 4
      vi.setSystemTime(new Date("2026-03-04"));

      const result = getLabelColorCurrentMonth(
        "2026-01-01",
        { status: "unpaid" },
        3,
      );

      expect(result.color).toBe("secondary");
      expect(result.label).toBe("Grace Period");
    });
  });

  describe("first month renting logic safety", () => {
    it("does not break when startDate is current month", () => {
      vi.setSystemTime(new Date("2026-03-02"));

      const result = getLabelColorCurrentMonth(
        "2026-03-01",
        { status: "unpaid" },
        3,
      );

      expect(["secondary", "error", "success"]).toContain(result.color);
      expect(typeof result.label).toBe("string");
    });
  });

  describe("default grace period", () => {
    it("uses default grace period of 3 days when not provided", () => {
      vi.setSystemTime(new Date("2026-03-10"));

      const result = getLabelColorCurrentMonth("2026-01-01", {
        status: "unpaid",
      });

      expect(result.color).toBe("error");
      expect(result.label).toBe("Past due");
    });
  });
});
