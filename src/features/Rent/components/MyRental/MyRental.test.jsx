import React from "react";

import MyRental from "./MyRental";
import { render, screen } from "@testing-library/react";
import { useGetUserDataByIdQuery } from "features/Api/firebaseUserApi";
import { useGetMaintenanceRecordsQuery } from "features/Api/maintenanceApi";
import { useGetPropertiesByPropertyIdQuery } from "features/Api/propertiesApi";
import { useGetRentsByPropertyIdQuery } from "features/Api/rentApi";
import {
  useGetActiveTenantsByEmailAddressQuery,
  useGetTenantByPropertyIdQuery,
} from "features/Api/tenantsApi";
import { renderWithTheme } from "src/vitestUtils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("common/utils", () => ({
  __esModule: true,
  fetchLoggedInUser: () => ({
    email: "test@test.com",
  }),
}));

vi.mock("features/Api/tenantsApi", () => ({
  __esModule: true,
  useGetActiveTenantsByEmailAddressQuery: vi.fn(),
  useGetTenantByPropertyIdQuery: vi.fn(),
}));

vi.mock("features/Api/mapAmenitiesApi", () => ({
  __esModule: true,
  useGetNearbyAmenitiesQuery: () => ({
    data: {},
    isLoading: false,
    isError: false,
  }),
}));

vi.mock("features/Api/propertiesApi", () => ({
  __esModule: true,
  useGetPropertiesByPropertyIdQuery: vi.fn(),
  useSaveAmenitiesForPropertyMutation: vi.fn(() => [
    vi.fn(),
    {
      isLoading: false,
    },
  ]),
  useFetchAdditionalAmenitiesQuery: () => ({
    data: {},
    isLoading: false,
    isError: false,
  }),
}));

vi.mock("features/Api/firebaseUserApi", () => ({
  __esModule: true,
  useUpdateUserByUidMutation: vi.fn(() => [
    vi.fn(),
    {
      isLoading: false,
    },
  ]),
  useGetUserDataByIdQuery: vi.fn(),
}));

vi.mock("features/Api/rentApi", () => ({
  __esModule: true,
  useGetRentsByPropertyIdQuery: vi.fn(),
  useCreateRentRecordMutation: vi.fn(() => [
    vi.fn(),
    {
      isLoading: false,
    },
  ]),
  useLazyGetRentByMonthQuery: vi.fn(() => [
    vi.fn(),
    {
      isLoading: false,
    },
  ]),
}));

vi.mock("features/Api/maintenanceApi", () => ({
  __esModule: true,
  useGetMaintenanceRecordsQuery: vi.fn(),
  useUpdateMaintenanceDataMutation: vi.fn(() => [
    vi.fn(),
    {
      isLoading: false,
    },
  ]),
  useLazyGetMaintenanceRecordsQuery: vi.fn(() => [
    vi.fn(),
    {
      isLoading: false,
    },
  ]),
}));

vi.mock("features/Api/externalIntegrationsApi", () => ({
  __esModule: true,
  useSendEmailMutation: () => [vi.fn()],
  useCheckStripeAccountStatusQuery: () => ({
    data: {},
    isLoading: false,
    isError: false,
  }),
}));

vi.mock(
  "features/Rent/utils/getSendEmailNotification",
  async (importOriginal) => {
    const actual = await importOriginal();

    return {
      ...actual,
      getSendEmailNotification: vi.fn(),
    };
  },
);

vi.mock("features/Rent/utils/getAppendDisclaimer", async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    getAppendDisclaimer: (m) => m,
  };
});

const resetMocks = () => {
  useGetActiveTenantsByEmailAddressQuery.mockReset();
  useGetTenantByPropertyIdQuery.mockReset();
  useGetPropertiesByPropertyIdQuery.mockReset();
  useGetUserDataByIdQuery.mockReset();
  useGetRentsByPropertyIdQuery.mockReset();
  useGetMaintenanceRecordsQuery.mockReset();
};

describe("MyRental snapshot tests", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    resetMocks();
    vi.useRealTimers();
  });

  it("should match snapshot when property does not exist", () => {
    useGetActiveTenantsByEmailAddressQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
    });

    useGetPropertiesByPropertyIdQuery.mockReturnValue({
      data: undefined,
      isLoading: false,
    });

    useGetTenantByPropertyIdQuery.mockReturnValue({
      data: [],
      isLoading: false,
    });

    useGetUserDataByIdQuery.mockReturnValue({
      data: {},
      isLoading: false,
    });

    useGetRentsByPropertyIdQuery.mockReturnValue({
      data: [{}],
      isLoading: false,
    });

    useGetMaintenanceRecordsQuery.mockReturnValue({
      data: [],
      isLoading: false,
    });

    render(<MyRental />);

    expect(
      screen.getByText(
        /No active properties have been assigned to you as a tenant/i,
      ),
    ).toBeInTheDocument();
  });

  it("should match snapshot when property exists", () => {
    vi.setSystemTime(new Date(2026, 5, 10, 12));

    useGetActiveTenantsByEmailAddressQuery.mockReturnValue({
      data: {
        propertyId: "123",
        isPrimary: true,
      },
      isLoading: false,
    });

    useGetPropertiesByPropertyIdQuery.mockReturnValue({
      data: {
        id: "123",
        name: "Charles Zanco Home",
        createdBy: "owner-1",
      },
      isLoading: false,
    });

    useGetTenantByPropertyIdQuery.mockReturnValue({
      data: [
        {
          isSoR: false,
        },
      ],
      isLoading: false,
    });

    useGetUserDataByIdQuery.mockReturnValue({
      data: {
        email: "owner@test.com",
        stripeAccountId: "acct_123",
      },
      isLoading: false,
    });

    useGetRentsByPropertyIdQuery.mockReturnValue({
      data: [],
      isLoading: false,
    });

    useGetMaintenanceRecordsQuery.mockReturnValue({
      data: [
        {
          id: "test-id",
          updatedBy: "testUserId",
          description: "The fridge broke and does not work anymore.",
          tenantEmailAddress: "testUserEmail@gmail.com",
          propertyOwnerId: "ownerId",
          propertyId: "testPropertyId",
          firstName: "John",
          tenantLastName: "Doe",
          createdOn: "2026-06-10T21:18:30.853Z",
          tenantId: "testTenantId",
          updatedOn: "2026-06-10T21:18:30.853Z",
          createdBy: "testUserId",
          maintenanceCategory: "Appliances",
        },
      ],
      isLoading: false,
    });

    const { container } = renderWithTheme(<MyRental />);

    expect(container).toMatchSnapshot();
  });
});
