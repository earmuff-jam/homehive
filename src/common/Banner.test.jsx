import React from "react";

import { useLocation } from "react-router-dom";

import Banner from "./Banner";
import { render, screen } from "@testing-library/react";
import { getIsBasePlanUser } from "src/utils/getIsBasePlanUser";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("react-router-dom", () => ({
  useLocation: vi.fn(),
}));

vi.mock("src/utils/getLoggedInUser", () => ({
  getLoggedInUser: vi.fn(),
}));

vi.mock("src/utils/getIsBasePlanUser", () => ({
  getIsBasePlanUser: vi.fn(),
}));

vi.mock("features/Api/firebaseUserApi", () => ({
  useUpdateUserByUidMutation: vi.fn(() => [
    vi.fn(),
    {
      isSuccess: false,
      isLoading: false,
    },
  ]),
}));

describe("Banner Tests", () => {
  describe("Banner Component Tests", () => {
    beforeEach(() => {
      vi.clearAllMocks();
    });

    it("renders banner when isBasePlanUser returns true", () => {
      useLocation.mockReturnValue({ pathname: "/dashboard" });
      getIsBasePlanUser.mockReturnValue(true);

      render(<Banner />);

      expect(
        screen.getByText(
          /We’ll log you out so you can sign back in and confirm your account./i,
        ),
      ).toBeInTheDocument();
    });

    it("does not render banner when isBasePlanUser returns false", () => {
      useLocation.mockReturnValue({ pathname: "/dashboard" });
      getIsBasePlanUser.mockReturnValue(false);

      render(<Banner />);

      expect(
        screen.queryByText(
          /We’ll log you out so you can sign back in and confirm your account./i,
        ),
      ).not.toBeInTheDocument();
    });
  });
  describe("Banner Snapshot tests", () => {
    it("should render the correct snapshot", () => {
      const { asFragment } = render(<Banner />);
      expect(asFragment()).toMatchSnapshot();
    });
  });
});
