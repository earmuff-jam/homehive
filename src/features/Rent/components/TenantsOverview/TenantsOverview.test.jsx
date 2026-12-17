import React from "react";

import TenantsOverview from "./TenantsOverview";
import { fireEvent, render, screen } from "@testing-library/react";
import { useMediaQuery } from "@mui/material";
import { describe, expect, it, vi } from "vitest";

vi.mock("@mui/material", async () => {
  const actual = await vi.importActual("@mui/material");

  return {
    ...actual,
    useMediaQuery: vi.fn(),
  };
});

vi.mock("common/AButton", () => ({
  default: ({ label, onClick }) => (
    <button onClick={onClick}>{label}</button>
  ),
}));

vi.mock("common/AIconButton", () => ({
  default: ({ ariaLabel, onClick }) => (
    <button aria-label={ariaLabel} onClick={onClick} />
  ),
}));

vi.mock("common/EmptyComponent", () => ({
  default: ({ caption }) => <div>{caption}</div>,
}));

vi.mock("common/RowHeader", () => ({
  default: ({ title, caption }) => (
    <div>
      <div>{title}</div>
      <div>{caption}</div>
    </div>
  ),
}));

vi.mock("features/Rent/components/TenantsOverview/Tenants", () => ({
  default: ({ activeTenants }) => (
    <div data-testid="tenants">{activeTenants.length} tenants</div>
  ),
}));

describe("TenantsOverview", () => {
  const toggleAssociateTenantsPopup = vi.fn();

  const defaultProps = {
    property: {
      id: "property-1",
      name: "Test Property",
    },
    activeTenants: [{ id: "tenant-1", email: "test@example.com" }],
    isTenantsLoading: false,
    refetchGetProperty: vi.fn(),
    toggleAssociateTenantsPopup,
    dataTour: "tenants-overview",
  };

  it("renders the property name and tenants heading", () => {
    useMediaQuery.mockReturnValue(false);

    render(<TenantsOverview {...defaultProps} />);

    expect(screen.getByText("Tenants")).toBeInTheDocument();
    expect(
      screen.getByText("Active tenants for Test Property"),
    ).toBeInTheDocument();
  });

  it("renders skeleton when tenants are loading", () => {
    useMediaQuery.mockReturnValue(false);

    const { container } = render(
      <TenantsOverview {...defaultProps} isTenantsLoading />,
    );

    expect(container.querySelector(".MuiSkeleton-root")).toBeInTheDocument();
    expect(screen.queryByTestId("tenants")).not.toBeInTheDocument();
  });

  it("renders empty component when there are no active tenants", () => {
    useMediaQuery.mockReturnValue(false);

    render(<TenantsOverview {...defaultProps} activeTenants={[]} />);

    expect(
      screen.getByText("Associate tenants to begin."),
    ).toBeInTheDocument();
  });

  it("renders Tenants component when active tenants exist", () => {
    useMediaQuery.mockReturnValue(false);

    render(<TenantsOverview {...defaultProps} />);

    expect(screen.getByTestId("tenants")).toHaveTextContent("1 tenants");
  });

  it("renders associate tenants button on larger screens", () => {
    useMediaQuery.mockReturnValue(false);

    render(<TenantsOverview {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: "Associate tenants" }),
    ).toBeInTheDocument();
  });

  it("renders associate tenants icon button on smaller screens", () => {
    useMediaQuery.mockReturnValue(true);

    render(<TenantsOverview {...defaultProps} />);

    expect(
      screen.getByRole("button", {
        name: "Associate tenants to selected property",
      }),
    ).toBeInTheDocument();
  });

  it("calls toggleAssociateTenantsPopup when associate button is clicked", () => {
    useMediaQuery.mockReturnValue(false);

    render(<TenantsOverview {...defaultProps} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Associate tenants" }),
    );

    expect(toggleAssociateTenantsPopup).toHaveBeenCalledOnce();
  });

  it("displays the active tenant count in the badge", () => {
    useMediaQuery.mockReturnValue(false);

    render(
      <TenantsOverview
        {...defaultProps}
        activeTenants={[
          { id: "tenant-1" },
          { id: "tenant-2" },
        ]}
      />,
    );

    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("sets the data-tour attribute", () => {
    useMediaQuery.mockReturnValue(false);

    const { container } = render(<TenantsOverview {...defaultProps} />);

    expect(
      container.querySelector('[data-tour="tenants-overview"]'),
    ).toBeInTheDocument();
  });
});