import { getOccupancyRate } from "features/Rent/utils/getOccupancyRate";
import { describe, expect, it } from "vitest";

describe("test getOccupancyRate function", () => {
  it("calculates occupancy for SoR", () => {
    const property = { units: 4 };
    const tenants = [{}, {}];

    expect(getOccupancyRate(property, tenants, true)).toBe(50);
  });

  it("returns 100% for non-SoR with tenants", () => {
    expect(getOccupancyRate({}, [{}], false)).toBe(100);
  });
});
