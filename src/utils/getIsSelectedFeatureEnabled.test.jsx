import { getIsSelectedFeatureEnabled } from "./getIsSelectedFeatureEnabled";
import { getAuthorizedFeatureFlags } from "src/utils/getAuthorizedFeatureFlags";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("src/utils/getAuthorizedFeatureFlags", () => ({
  getAuthorizedFeatureFlags: vi.fn(),
}));

describe("getIsSelectedFeatureEnabled", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns true when the selected feature is enabled", () => {
    vi.mocked(getAuthorizedFeatureFlags).mockReturnValue(
      new Map([["analytics", true]]),
    );

    expect(getIsSelectedFeatureEnabled("analytics")).toBe(true);
  });

  it("returns false when the selected feature is disabled", () => {
    vi.mocked(getAuthorizedFeatureFlags).mockReturnValue(
      new Map([["analytics", false]]),
    );

    expect(getIsSelectedFeatureEnabled("analytics")).toBe(false);
  });

  it("returns false when the selected feature does not exist", () => {
    vi.mocked(getAuthorizedFeatureFlags).mockReturnValue(
      new Map([["analytics", true]]),
    );

    expect(getIsSelectedFeatureEnabled("esign")).toBe(false);
  });

  it("returns false when the feature map is undefined", () => {
    vi.mocked(getAuthorizedFeatureFlags).mockReturnValue(undefined);

    expect(getIsSelectedFeatureEnabled("analytics")).toBe(false);
  });

  it("calls getAuthorizedFeatureFlags once", () => {
    vi.mocked(getAuthorizedFeatureFlags).mockReturnValue(
      new Map([["analytics", true]]),
    );

    getIsSelectedFeatureEnabled("analytics");

    expect(getAuthorizedFeatureFlags).toHaveBeenCalledOnce();
  });
});
