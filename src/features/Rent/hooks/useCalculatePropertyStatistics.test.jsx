import { useCalculatePropertyStatistics } from "./useCalculatePropertyStatistics";
import { PAYMENT_STATUS } from "features/Rent/constants";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

describe("useCalculatePropertyStatistics", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-16T12:00:00"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns default rent statistics when there is no tenant start date", () => {
    const result = useCalculatePropertyStatistics(
      [{ id: "property-1" }],
      "property-1",
      [{ propertyId: "property-1", rent: 1000 }],
      [],
    );

    expect(result.outstandingBalance).toBe(0);
    expect(result.averageLateRentPayment).toBe(0);
    expect(result.averageOnTimeRentPayment).toBe(0);
  });

  it("returns the selected property and primary tenant", () => {
    const property = {
      id: "property-1",
      rentee: ["tenant@example.com"],
    };

    const tenant = {
      propertyId: "property-1",
      startDate: "2026-01-01",
      term: "12m",
      rent: 1000,
      gracePeriod: 0,
    };

    const result = useCalculatePropertyStatistics(
      [property],
      "property-1",
      [tenant],
      [],
    );

    expect(result.selectedProperty).toEqual(property);
    expect(result.primaryTenant).toEqual(tenant);
    expect(result.leaseExiprationDate).toBe("01-01-2027");
  });

  it("calculates on-time rent payments", () => {
    const tenant = {
      propertyId: "property-1",
      startDate: "2026-10-01",
      term: "12m",
      rent: 1000,
      gracePeriod: 0,
    };

    const rents = [
      {
        rentMonth: "November",
        status: PAYMENT_STATUS.Paid,
        createdOn: "2026-11-01",
        propertyId: "property-1",
      },
    ];

    const result = useCalculatePropertyStatistics(
      [{ id: "property-1", rentee: ["tenant@example.com"] }],
      "property-1",
      [tenant],
      rents,
    );

    expect(result.averageOnTimeRentPayment).toBe(1);
  });

  it("calculates late rent payment days", () => {
    const tenant = {
      propertyId: "property-1",
      startDate: "2026-10-01",
      term: "12m",
      rent: 1000,
      gracePeriod: 0,
    };

    const rents = [
      {
        rentMonth: "November",
        status: PAYMENT_STATUS.Paid,
        createdOn: "2026-11-05",
        propertyId: "property-1",
      },
    ];

    const result = useCalculatePropertyStatistics(
      [{ id: "property-1", rentee: ["tenant@example.com"] }],
      "property-1",
      [tenant],
      rents,
    );

    expect(result.averageLateRentPayment).toBe(4);
  });

  it("calculates outstanding balance for unpaid rent", () => {
    const tenant = {
      propertyId: "property-1",
      startDate: "2026-10-01",
      term: "12m",
      rent: 1000,
      gracePeriod: 0,
    };

    const result = useCalculatePropertyStatistics(
      [{ id: "property-1", rentee: ["tenant@example.com"] }],
      "property-1",
      [tenant],
      [],
    );

    expect(result.outstandingBalance).toBe(2000);
  });

  it("calculates average vacancy days across properties", () => {
    const properties = [
      { id: "property-1", moveOutDate: "2026-10-01", rentee: [] },
      { id: "property-2", moveOutDate: "2026-11-01", rentee: [] },
    ];

    const tenants = [
      { propertyId: "property-1", startDate: "2026-10-11" },
      { propertyId: "property-2", startDate: "2026-11-21" },
    ];

    const result = useCalculatePropertyStatistics(
      properties,
      "property-1",
      tenants,
      [],
    );

    expect(result.averageDaysToCompleteVacancy).toBe(15.5);
    expect(result.averageEmptyDaysAcrossProperties).toBe(31);
  });

  it("returns zero average vacancy days when there are no properties", () => {
    const result = useCalculatePropertyStatistics([], "property-1", [], []);

    expect(result.averageDaysToCompleteVacancy).toBe(0);
    expect(result.averageEmptyDaysAcrossProperties).toBe(0);
  });
});