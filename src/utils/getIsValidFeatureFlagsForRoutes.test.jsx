import { getIsValidFeatureFlagsForRoutes } from "./getIsValidFeatureFlagsForRoutes";
import { describe, expect, it } from "vitest";

describe("getIsValidFeatureFlagsForRoutes", () => {
  it("returns true when all required flags are enabled", () => {
    const validRouteFlags = new Map([
      ["analytics", true],
      ["esign", true],
      ["invoicer", true],
    ]);

    const requiredFlags = ["analytics", "esign"];

    expect(
      getIsValidFeatureFlagsForRoutes(validRouteFlags, requiredFlags),
    ).toBe(true);
  });

  it("returns false when at least one required flag is disabled", () => {
    const validRouteFlags = new Map([
      ["analytics", true],
      ["esign", false],
    ]);

    const requiredFlags = ["analytics", "esign"];

    expect(
      getIsValidFeatureFlagsForRoutes(validRouteFlags, requiredFlags),
    ).toBe(false);
  });

  it("returns false when a required flag does not exist", () => {
    const validRouteFlags = new Map([["analytics", true]]);

    expect(
      getIsValidFeatureFlagsForRoutes(validRouteFlags, ["analytics", "esign"]),
    ).toBe(false);
  });

  it("returns true when no required flags are provided", () => {
    const validRouteFlags = new Map([["analytics", false]]);

    expect(getIsValidFeatureFlagsForRoutes(validRouteFlags, [])).toBe(true);
  });

  it("returns true when requiredFlags is omitted", () => {
    expect(getIsValidFeatureFlagsForRoutes(new Map())).toBe(true);
  });
});
