import { getIsBasePlanUser } from "./getIsBasePlanUser";
import { MainRentAppRouteUri } from "src/constants";
import { getLoggedInUser } from "src/utils/getLoggedInUser";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("src/utils/getLoggedInUser", () => ({
  getLoggedInUser: vi.fn(),
}));

describe("getIsBasePlanUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns true when user has no role and pathname includes rent route", () => {
    vi.mocked(getLoggedInUser).mockReturnValue({});

    const result = getIsBasePlanUser(MainRentAppRouteUri);

    expect(result).toBe(true);
    expect(getLoggedInUser).toHaveBeenCalledOnce();
  });

  it("returns true when logged-in user is undefined", () => {
    vi.mocked(getLoggedInUser).mockReturnValue(undefined);

    const result = getIsBasePlanUser(MainRentAppRouteUri);

    expect(result).toBe(true);
  });

  it("returns false when user has a role", () => {
    vi.mocked(getLoggedInUser).mockReturnValue({ role: "ADMIN" });

    const result = getIsBasePlanUser(MainRentAppRouteUri);

    expect(result).toBe(false);
  });

  it("returns false when pathname does not include rent route", () => {
    const result = getIsBasePlanUser("/invoice");

    expect(result).toBe(false);
    expect(getLoggedInUser).not.toHaveBeenCalled();
  });

  it("returns false when pathname is empty", () => {
    const result = getIsBasePlanUser();

    expect(result).toBe(false);
    expect(getLoggedInUser).not.toHaveBeenCalled();
  });
});
