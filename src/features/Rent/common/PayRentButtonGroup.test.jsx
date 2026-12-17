import React from "react";

import PayRentButtonGroup from "./PayRentButtonGroup";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { PAYMENT_TYPE } from "features/Rent/constants";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  mockGetUserDataByIdQuery,
  mockHandleStripeClick,
  mockHandleCashAppClick,
} = vi.hoisted(() => ({
  mockGetUserDataByIdQuery: vi.fn(),
  mockHandleStripeClick: vi.fn(),
  mockHandleCashAppClick: vi.fn(),
}));

vi.mock("src/utils/getLoggedInUser", () => ({
  getLoggedInUser: () => ({ uid: "user-1" }),
}));

vi.mock("features/Api/firebaseUserApi", () => ({
  useGetUserDataByIdQuery: (...args) => mockGetUserDataByIdQuery(...args),
}));

vi.mock("common/AButton", () => ({
  default: ({ label, disabled, loading, onClick }) => (
    <button
      type="button"
      disabled={disabled}
      data-loading={loading}
      onClick={onClick}
    >
      {label}
    </button>
  ),
}));

const cashAppOption = Object.values(PAYMENT_TYPE).find((option) =>
  /cashapp/i.test(option.buttonLabel),
);

const defaultProps = {
  isStripeStatusLoading: false,
  isStripeValid: true,
  isCashAppValid: true,
  handleStripeClick: mockHandleStripeClick,
  handleCashAppClick: mockHandleCashAppClick,
  isRentPaymentSuccessForCurrentMonth: false,
};

const mockCashAppPreference = () => {
  mockGetUserDataByIdQuery.mockReturnValue({
    data: {
      preferredMethodOfRentPayment: cashAppOption.value,
    },
  });
};

describe("PayRentButtonGroup", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockGetUserDataByIdQuery.mockReturnValue({
      data: {},
    });
  });

  it("renders the default payment option", () => {
    render(<PayRentButtonGroup {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: "Card Payment" }),
    ).toBeInTheDocument();
  });

  it("uses the user's preferred payment method", () => {
    mockCashAppPreference();

    render(<PayRentButtonGroup {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: "Cash App" }),
    ).toBeInTheDocument();
  });

  it("calls the Stripe handler when Stripe is selected", () => {
    render(<PayRentButtonGroup {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Card Payment" }));

    expect(mockHandleStripeClick).toHaveBeenCalledTimes(1);
    expect(mockHandleCashAppClick).not.toHaveBeenCalled();
  });

  it("calls the Cash App handler when Cash App is selected", () => {
    mockCashAppPreference();

    render(<PayRentButtonGroup {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Cash App" }));

    expect(mockHandleCashAppClick).toHaveBeenCalledTimes(1);
    expect(mockHandleStripeClick).not.toHaveBeenCalled();
  });

  it("allows the user to change the payment method", async () => {
    render(<PayRentButtonGroup {...defaultProps} />);

    fireEvent.click(
      screen.getByRole("button", { name: "select merge strategy" }),
    );

    fireEvent.click(
      await screen.findByRole("menuitem", { name: "Pay with Cashapp" }),
    );

    expect(
      screen.getByRole("button", { name: "Cash App" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cash App" }));

    expect(mockHandleCashAppClick).toHaveBeenCalledTimes(1);
  });

  it("disables the Stripe payment button when Stripe is invalid", () => {
    render(<PayRentButtonGroup {...defaultProps} isStripeValid={false} />);

    expect(screen.getByRole("button", { name: "Card Payment" })).toBeDisabled();
  });

  it("disables the Cash App payment button when Cash App is invalid", () => {
    mockCashAppPreference();

    render(<PayRentButtonGroup {...defaultProps} isCashAppValid={false} />);

    expect(screen.getByRole("button", { name: "Cash App" })).toBeDisabled();
  });

  it("shows the Stripe loading state", () => {
    render(<PayRentButtonGroup {...defaultProps} isStripeStatusLoading />);

    expect(
      screen.getByRole("button", { name: "Card Payment" }),
    ).toHaveAttribute("data-loading", "true");
  });

  it("does not show the Stripe loading state for Cash App", () => {
    mockCashAppPreference();

    render(<PayRentButtonGroup {...defaultProps} isStripeStatusLoading />);

    expect(screen.getByRole("button", { name: "Cash App" })).toHaveAttribute(
      "data-loading",
      "false",
    );
  });

  it("disables the dropdown when rent has already been paid", () => {
    render(
      <PayRentButtonGroup
        {...defaultProps}
        isRentPaymentSuccessForCurrentMonth
      />,
    );

    expect(
      screen.getByRole("button", { name: "select merge strategy" }),
    ).toBeDisabled();
  });

  it("fetches the logged-in user's payment preferences", () => {
    render(<PayRentButtonGroup {...defaultProps} />);

    expect(mockGetUserDataByIdQuery).toHaveBeenCalledWith("user-1", {
      skip: false,
    });
  });
});
