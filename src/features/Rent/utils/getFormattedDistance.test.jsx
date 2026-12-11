import { getFormattedDistance } from "./getFormattedDistance";
import { describe, expect, it } from "vitest";

describe("getFormattedDistance", () => {
  it.each([
    { distance: 0, expected: "0 m" },
    { distance: 100, expected: "100 m" },
    { distance: 499.6, expected: "500 m" },
    { distance: 999, expected: "999 m" },
    { distance: 1000, expected: "1.0 km" },
    { distance: 1500, expected: "1.5 km" },
    { distance: 12345, expected: "12.3 km" },
  ])(
    "should format $distance meters as $expected",
    ({ distance, expected }) => {
      expect(getFormattedDistance(distance)).toBe(expected);
    },
  );
});
