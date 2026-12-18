import dayjs from "dayjs";

import { PAYMENT_STATUS } from "features/Rent/constants";

const calculateRentInfo = (
  totalMonthsRenting,
  rentsForSelectedProperty,
  primaryTenant,
) => {
  if (!primaryTenant?.startDate) {
    return {
      totalOnTimePaymentsMade: 0,
      totalLateDaysPaymentMade: 0,
      outstandingBalance: 0,
    };
  }

  const totalTimeline = Math.min(totalMonthsRenting, 12);
  const populateRentDetails = Array.from(
    { length: totalTimeline },
    (_, idx) => idx + 1,
  ).reduce(
    (acc, el) => {
      const rentDueOn = dayjs(primaryTenant.startDate)
        .add(el, "month")
        .add(primaryTenant.gracePeriod || 0, "day");

      const monthRentDueOn = rentDueOn.format("MMMM");

      const selectedMonthRent = rentsForSelectedProperty?.find(
        (filteredRent) => filteredRent?.rentMonth === monthRentDueOn,
      );

      const isRentForSelectedMonthPaid = [
        PAYMENT_STATUS.Paid,
        PAYMENT_STATUS.Complete,
        PAYMENT_STATUS.Manual,
      ].includes(selectedMonthRent?.status);

      if (isRentForSelectedMonthPaid) {
        const rentPaidOn = dayjs(selectedMonthRent.createdOn);

        if (!rentPaidOn.isAfter(rentDueOn)) {
          acc.totalOnTimePaymentsMade++;
        } else {
          const lateDays = rentPaidOn
            .startOf("day")
            .diff(rentDueOn.startOf("day"), "day");

          acc.totalLateDaysPaymentMade += lateDays;
        }
      } else {
        acc.outstandingBalance += primaryTenant.rent;
      }

      return acc;
    },
    {
      totalOnTimePaymentsMade: 0,
      totalLateDaysPaymentMade: 0,
      outstandingBalance: 0,
    },
  );

  return populateRentDetails;
};

export const useCalculatePropertyStatistics = (
  properties = [],
  selectedPropertyId,
  existingTenants = [],
  existingRents = [],
) => {
  const selectedProperty = properties?.find(
    (property) => property?.id === selectedPropertyId,
  );

  const filteredTenants = existingTenants?.filter(
    (existingTenant) => existingTenant?.propertyId === selectedPropertyId,
  );

  const filteredRentsForSelectedProperty = existingRents?.filter(
    (existing) => existing?.propertyId === selectedPropertyId,
  );

  // TODO - need to revamp SoR, work in another ticket
  const isAnyTenantSoR = existingTenants?.some((tenant) => tenant?.isSoR);
  const primaryTenant = isAnyTenantSoR
    ? filteredTenants[0]
    : filteredTenants[0];

  const unit = primaryTenant?.term?.endsWith("y") ? "year" : "month";
  const leaseExiprationDate = dayjs(primaryTenant?.startDate).add(
    parseInt(primaryTenant?.term),
    unit,
  );

  const formattedLeaseExpirationDate =
    leaseExiprationDate?.format("MM-DD-YYYY");

  const totalMonthsRenting = primaryTenant?.startDate
    ? dayjs().diff(dayjs(primaryTenant.startDate), "month")
    : 0;

  const draftRentInfo = calculateRentInfo(
    totalMonthsRenting,
    filteredRentsForSelectedProperty,
    primaryTenant,
  );

  const averageOnTimeRentPayment =
    filteredRentsForSelectedProperty?.length > 0
      ? draftRentInfo?.totalOnTimePaymentsMade /
        filteredRentsForSelectedProperty?.length
      : 0;

  const propertyVacantDaysCount =
    selectedProperty?.rentee?.length <= 0
      ? Math.max(
          dayjs(selectedProperty?.moveOutDate).diff(
            dayjs(primaryTenant?.startDate),
          ),
          0,
        )
      : 0;

  // calculates the total days the property is empty
  const totalEmptyDaysAcrossAllProperties = properties?.reduce((acc, el) => {
    const tenantForSelectedProperty = existingTenants?.find(
      (existing) => existing?.propertyId === el.id,
    );

    const totalDiffInDays = Math.max(
      dayjs(tenantForSelectedProperty?.startDate).diff(
        dayjs(el?.moveOutDate),
        "day",
      ),
      0,
    );

    return acc + totalDiffInDays;
  }, 0);

  const averageDaysToCompleteVacancy =
    properties?.length > 0
      ? totalEmptyDaysAcrossAllProperties / properties?.length
      : 0;

  return {
    primaryTenant: primaryTenant,
    isAnyTenantSoR: isAnyTenantSoR,
    selectedProperty: selectedProperty,
    outstandingBalance: draftRentInfo?.outstandingBalance,
    averageLateRentPayment: draftRentInfo?.totalLateDaysPaymentMade,
    averageOnTimeRentPayment: averageOnTimeRentPayment,
    leaseExiprationDate: formattedLeaseExpirationDate,
    propertyVacantDaysCount: propertyVacantDaysCount,
    averageDaysToCompleteVacancy: averageDaysToCompleteVacancy,
    averageEmptyDaysAcrossProperties: totalEmptyDaysAcrossAllProperties,
  };
};
