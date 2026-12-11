import { getNumberOfDaysPastDue } from "./getNumberOfDaysPastDue";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("getNumberOfDaysPastDue", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("should return false and zero count when tenant start date is in the future", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00"));

    const result = getNumberOfDaysPastDue("2026-12-15");

    expect(result).toEqual({
      value: false,
      count: 0,
    });
  });

  it("should calculate days past due during the first month", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00"));

    const result = getNumberOfDaysPastDue("2026-12-05");

    expect(result).toEqual({
      value: true,
      count: 6,
    });
  });

  it("should return false when within the grace period", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-03T12:00:00"));

    const result = getNumberOfDaysPastDue("2026-11-15");

    expect(result).toEqual({
      value: false,
      count: 0,
    });
  });

  it("should calculate days past grace period for existing tenants", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00"));

    const result = getNumberOfDaysPastDue("2026-11-15");

    expect(result).toEqual({
      value: true,
      count: 7,
    });
  });

  it("should respect a custom grace period", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T12:00:00"));

    const result = getNumberOfDaysPastDue("2026-11-15", 5);

    expect(result).toEqual({
      value: true,
      count: 4,
    });
  });

  it("should use the default grace period of 3 days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-04T12:00:00"));

    const result = getNumberOfDaysPastDue("2026-11-15");

    expect(result).toEqual({
      value: false,
      count: 0,
    });
  });
});
