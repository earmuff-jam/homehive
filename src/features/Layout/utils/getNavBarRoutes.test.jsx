import { getNavBarRoutes } from "./getNavBarRoutes";
import { Role } from "src/constants";
import { getIsValidFeatureFlagsForRoutes } from "src/utils/getIsValidFeatureFlagsForRoutes";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("src/utils/getAuthorizedFeatureFlags", () => ({
  getAuthorizedFeatureFlags: () =>
    new Map([
      ["analytics", true],
      ["invoicer", true],
      ["esign", false],
      ["emailService", true],
    ]),
}));

vi.mock("src/utils/getIsValidFeatureFlagsForRoutes", () => ({
  getIsValidFeatureFlagsForRoutes: vi.fn(),
}));

describe("validate function behavior", () => {
  describe("getNavBarRoutes", () => {
    const baseUser = {
      uid: "123",
      role: "ADMIN",
    };

    beforeEach(() => {
      vi.clearAllMocks();
    });

    it("returns routes when everything is valid", () => {
      getIsValidFeatureFlagsForRoutes.mockReturnValue(true);

      const routes = [
        {
          requiredFlags: ["analytics"],
          config: {
            invalidRoles: [Role.Owner],
            isLoggedInFeature: true,
          },
        },
      ];

      const result = getNavBarRoutes(routes, baseUser);

      expect(result).toHaveLength(1);
    });

    it("filters out route when feature flags invalid", () => {
      getIsValidFeatureFlagsForRoutes.mockReturnValue(false);

      const routes = [
        {
          requiredFlags: ["esign"],
          config: {},
        },
      ];

      const result = getNavBarRoutes(routes, baseUser);

      expect(result).toHaveLength(0);
    });

    it("filters out route when role not allowed", () => {
      getIsValidFeatureFlagsForRoutes.mockReturnValue(true);

      const routes = [
        {
          requiredFlags: [],
          config: {
            invalidRoles: [Role.Admin],
          },
        },
      ];

      const result = getNavBarRoutes(routes, baseUser);

      expect(result).toHaveLength(0);
    });

    it("filters out route when login required but user not logged in", () => {
      getIsValidFeatureFlagsForRoutes.mockReturnValue(true);

      const routes = [
        {
          requiredFlags: [],
          config: {
            isLoggedInFeature: true,
          },
        },
      ];

      const result = getNavBarRoutes(routes, null);

      expect(result).toHaveLength(0);
    });

    it("allows route when no restrictions", () => {
      getIsValidFeatureFlagsForRoutes.mockReturnValue(true);

      const routes = [
        {
          requiredFlags: [],
          config: {},
        },
      ];

      const result = getNavBarRoutes(routes, null);

      expect(result).toHaveLength(1);
    });
  });
});
