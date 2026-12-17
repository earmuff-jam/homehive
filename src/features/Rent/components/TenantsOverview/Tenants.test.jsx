import React from "react";

import Tenants from "./Tenants";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useSendEmailMutation } from "features/Api/externalIntegrationsApi";
import { useLazyGetRentsByPropertyIdWithFiltersQuery } from "features/Api/rentApi";
import { useRemoveTenantAssociationMutation } from "features/Api/tenantsApi";
import { useGetSelectedPropertyDetails } from "features/Rent/hooks/useGetSelectedPropertyDetails";
import { getAppendDisclaimer } from "features/Rent/utils/getAppendDisclaimer";
import { getEmailMessage } from "features/Rent/utils/getEmailMessage";
import { getSendEmailNotification } from "features/Rent/utils/getSendEmailNotification";
import { getLoggedInUser } from "src/utils/getLoggedInUser";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("features/Api/externalIntegrationsApi", () => ({
  useSendEmailMutation: vi.fn(),
}));

vi.mock("features/Api/rentApi", () => ({
  useLazyGetRentsByPropertyIdWithFiltersQuery: vi.fn(),
}));

vi.mock("features/Api/tenantsApi", () => ({
  useRemoveTenantAssociationMutation: vi.fn(),
}));

vi.mock("features/Rent/hooks/useGetSelectedPropertyDetails", () => ({
  useGetSelectedPropertyDetails: vi.fn(),
}));

vi.mock("features/Rent/utils/getAppendDisclaimer", () => ({
  getAppendDisclaimer: vi.fn(() => "Email with disclaimer"),
}));

vi.mock("features/Rent/utils/getEmailMessage", () => ({
  getEmailMessage: vi.fn(() => "Tenant removed"),
}));

vi.mock("features/Rent/utils/getSendEmailNotification", () => ({
  getSendEmailNotification: vi.fn(),
}));

vi.mock("src/utils/getLoggedInUser", () => ({
  getLoggedInUser: vi.fn(),
}));

vi.mock("common/ConfirmationBox", () => ({
  default: ({ isOpen, handleConfirm, handleCancel }) =>
    isOpen ? (
      <div>
        <button onClick={handleConfirm}>Confirm</button>
        <button onClick={handleCancel}>Cancel</button>
      </div>
    ) : null,
  DefaultConfirmationBoxProps: { value: false, updateKey: null },
}));

vi.mock("common/CustomSnackbar", () => ({
  default: ({ showSnackbar }) =>
    showSnackbar ? <div>Changes saved.</div> : null,
}));

describe("Tenants", () => {
  const primaryTenant = {
    id: "tenant-1",
    email: "primary@example.com",
    isPrimary: true,
    isSoR: false,
    rent: 1200,
    term: "12 months",
    startDate: "2026-01-01",
  };

  const secondaryTenant = {
    id: "tenant-2",
    email: "secondary@example.com",
    isPrimary: false,
    isSoR: true,
    rent: 500,
    term: "6 months",
    startDate: "2026-02-01",
  };

  const property = {
    id: "property-1",
    name: "Test Property",
    additionalRent: 100,
    rentees: ["primary@example.com", "secondary@example.com"],
  };

  const removeTenant = vi.fn();
  const getRentsByPropertyId = vi.fn();
  const sendEmail = vi.fn();
  const refetchGetProperty = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    getLoggedInUser.mockReturnValue({
      uid: "owner-1",
      email: "owner@example.com",
    });

    useSendEmailMutation.mockReturnValue([sendEmail]);

    useLazyGetRentsByPropertyIdWithFiltersQuery.mockReturnValue([
      getRentsByPropertyId,
      { data: [] },
    ]);

    useRemoveTenantAssociationMutation.mockReturnValue([
      removeTenant,
      {
        isLoading: false,
        isSuccess: false,
        originalArgs: undefined,
      },
    ]);

    useGetSelectedPropertyDetails.mockReturnValue({
      nextPaymentDueDate: "Jan 1, 2027",
    });
  });

  it("renders active tenants with primary tenant first", () => {
    render(
      <Tenants
        activeTenants={[secondaryTenant, primaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    const emails = screen.getAllByText(/@example.com/);

    expect(emails[0]).toHaveTextContent("primary@example.com");
    expect(emails[1]).toHaveTextContent("secondary@example.com");
  });

  it("displays monthly rent for the primary tenant", () => {
    render(
      <Tenants
        activeTenants={[primaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    expect(screen.getByText("1300.00")).toBeInTheDocument();
    expect(screen.getByText("Monthly Rent")).toBeInTheDocument();
  });

  it("displays tenant lease information", () => {
    render(
      <Tenants
        activeTenants={[primaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    expect(screen.getByText("12 months")).toBeInTheDocument();
    expect(screen.getByText("Jan 01, 2026")).toBeInTheDocument();
    expect(screen.getByText("Primary Renter")).toBeInTheDocument();
  });

  it("fetches rents when property ID is available", () => {
    render(
      <Tenants
        activeTenants={[]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    expect(getRentsByPropertyId).toHaveBeenCalledWith(
      expect.objectContaining({
        propertyId: "property-1",
        tenantEmails: property.rentees,
      }),
    );
  });

  it("opens confirmation box when removing a tenant", () => {
    render(
      <Tenants
        activeTenants={[primaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Remove tenant from property",
      }),
    );

    expect(screen.getByText("Confirm")).toBeInTheDocument();
  });

  it("removes tenant association when confirmed", () => {
    render(
      <Tenants
        activeTenants={[primaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Remove tenant from property",
      }),
    );

    fireEvent.click(screen.getByText("Confirm"));

    expect(removeTenant).toHaveBeenCalledWith(
      expect.objectContaining({
        tenantId: "tenant-1",
        propertyId: "property-1",
        removedPropertyName: "Test Property",
        removedTenantEmail: "primary@example.com",
        rentees: ["secondary@example.com"],
        updatedBy: "owner-1",
      }),
    );
  });

  it("sends removal email and refetches property after successful removal", async () => {
    useRemoveTenantAssociationMutation.mockReturnValue([
      removeTenant,
      {
        isLoading: false,
        isSuccess: true,
        originalArgs: {
          removedPropertyName: "Test Property",
          removedTenantEmail: "primary@example.com",
        },
      },
    ]);

    render(
      <Tenants
        activeTenants={[primaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    await waitFor(() => {
      expect(getAppendDisclaimer).toHaveBeenCalled();
      expect(getEmailMessage).toHaveBeenCalled();
      expect(getSendEmailNotification).toHaveBeenCalledWith(
        expect.objectContaining({
          to: "primary@example.com",
          subject: expect.stringContaining("Test Property"),
          body: "Email with disclaimer",
          ccEmailIds: ["owner@example.com"],
          sendEmail,
        }),
      );

      expect(refetchGetProperty).toHaveBeenCalled();
    });

    expect(screen.getByText("Changes saved.")).toBeInTheDocument();
  });

  it("does not display monthly rent for secondary tenants", () => {
    render(
      <Tenants
        activeTenants={[secondaryTenant]}
        property={property}
        refetchGetProperty={refetchGetProperty}
      />,
    );

    expect(screen.queryByText("Monthly Rent")).not.toBeInTheDocument();
  });
});
