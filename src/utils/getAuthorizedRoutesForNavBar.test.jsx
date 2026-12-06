import { getAuthorizedRoutesForNavBar } from "./getAuthorizedRoutesForNavBar";
import { describe, expect, it } from "vitest";

describe("getAuthorizedRoutesForNavBar", () => {
  it("returns only routes with displayInNavBar set to true", () => {
    const draftRoutes = [
      { path: "/rent", config: { displayInNavBar: true } },
      { path: "/invoice", config: { displayInNavBar: false } },
      { path: "/esign", config: { displayInNavBar: true } },
    ];

    const result = getAuthorizedRoutesForNavBar(draftRoutes);

    expect(result).toEqual([draftRoutes[0], draftRoutes[2]]);
  });

  it("returns an empty array when no routes are provided", () => {
    expect(getAuthorizedRoutesForNavBar()).toEqual([]);
  });

  it("returns an empty array when draftRoutes is null", () => {
    expect(getAuthorizedRoutesForNavBar(null)).toEqual([]);
  });

  it("returns an empty array when no routes are displayed in the navbar", () => {
    const draftRoutes = [
      { path: "/rent", config: { displayInNavBar: false } },
      { path: "/invoice", config: { displayInNavBar: false } },
    ];

    expect(getAuthorizedRoutesForNavBar(draftRoutes)).toEqual([]);
  });
});
