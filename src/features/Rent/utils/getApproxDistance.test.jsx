import { getApproxDistance } from "./getApproxDistance";
import { describe, expect, it } from "vitest";

describe("getApproxDistance", () => {
  it("should return 0 when both coordinates are the same", () => {
    const result = getApproxDistance(40.7128, -74.006, 40.7128, -74.006);

    expect(result).toBe(0);
  });

  it("should calculate the distance between two different coordinates", () => {
    const result = getApproxDistance(40.7128, -74.006, 34.0522, -118.2437);

    // New York to Los Angeles is approximately 3,936 km.
    expect(result).toBeCloseTo(3936000, -3);
  });

  it("should return the same distance regardless of coordinate order", () => {
    const distanceA = getApproxDistance(40.7128, -74.006, 34.0522, -118.2437);
    const distanceB = getApproxDistance(34.0522, -118.2437, 40.7128, -74.006);

    expect(distanceA).toBeCloseTo(distanceB, 5);
  });

  it("should calculate the distance between nearby coordinates", () => {
    const result = getApproxDistance(0, 0, 0, 0.01);

    // Approximately 1,111 meters.
    expect(result).toBeCloseTo(1111.95, 0);
  });
});
