import React from "react";

import { Route } from "react-router-dom";

import { getRoutes } from "./getRoutes";
import AuthenticationGuard from "features/Auth/AuthenticationGuard";
import SubscriptionGuard from "features/Rent/components/Subscription/SubscriptionGuard";
import { getAuthorizedFeatureFlags } from "src/utils/getAuthorizedFeatureFlags";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("src/utils/getAuthorizedFeatureFlags", () => ({
  getAuthorizedFeatureFlags: vi.fn(),
}));

describe("getRoutes", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(getAuthorizedFeatureFlags).mockReturnValue(
      new Map([
        ["analytics", true],
        ["esign", true],
        ["invoicer", false],
      ]),
    );
  });

  it("returns routes when required feature flags are enabled", () => {
    const draftRoutes = [
      {
        path: "/analytics",
        element: <div>Analytics</div>,
        requiredFlags: ["analytics"],
      },
      {
        path: "/esign",
        element: <div>Esign</div>,
        requiredFlags: ["esign"],
      },
    ];

    const result = getRoutes(draftRoutes);

    expect(result).toHaveLength(2);
    expect(result.every((route) => route.type === Route)).toBe(true);
    expect(result.map((route) => route.props.path)).toEqual([
      "/analytics",
      "/esign",
    ]);
  });

  it("excludes routes when required feature flags are disabled", () => {
    const draftRoutes = [
      {
        path: "/invoicer",
        element: <div>Invoicer</div>,
        requiredFlags: ["invoicer"],
      },
    ];

    expect(getRoutes(draftRoutes)).toEqual([]);
  });

  it("returns routes without authentication guards when login is not required", () => {
    const element = <div>Public Page</div>;

    const result = getRoutes([
      {
        path: "/public",
        element,
      },
    ]);

    expect(result).toHaveLength(1);
    expect(result[0].props.element).toBe(element);
  });

  it("wraps routes with AuthenticationGuard when login is required", () => {
    const element = <div>Protected Page</div>;

    const result = getRoutes([
      {
        path: "/protected",
        element,
        config: {
          isLoggedInFeature: true,
        },
      },
    ]);

    const wrappedElement = result[0].props.element;

    expect(wrappedElement.type).toBe(AuthenticationGuard);
    expect(wrappedElement.props.children).toBe(element);
  });

  it("wraps routes with both guards when subscription is required", () => {
    const element = <div>Subscription Page</div>;

    const result = getRoutes([
      {
        path: "/subscription",
        element,
        config: {
          isLoggedInFeature: true,
          isProtectedBySubscriptionGuard: true,
        },
      },
    ]);

    const authElement = result[0].props.element;
    const subscriptionElement = authElement.props.children;

    expect(authElement.type).toBe(AuthenticationGuard);
    expect(subscriptionElement.type).toBe(SubscriptionGuard);
    expect(subscriptionElement.props.children).toBe(element);
  });

  it("returns an empty array when no routes are provided", () => {
    expect(getRoutes()).toEqual([]);
  });

  it("handles routes with default config and requiredFlags", () => {
    const element = <div>Default Route</div>;

    const result = getRoutes([
      {
        path: "/default",
        element,
      },
    ]);

    expect(result).toHaveLength(1);
    expect(result[0].props.path).toBe("/default");
    expect(result[0].props.element).toBe(element);
  });

  it("calls getAuthorizedFeatureFlags once per invocation", () => {
    getRoutes([{ path: "/", element: <div>Home</div> }]);

    expect(getAuthorizedFeatureFlags).toHaveBeenCalledOnce();
  });
});
