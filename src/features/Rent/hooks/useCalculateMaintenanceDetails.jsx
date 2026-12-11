import dayjs from "dayjs";

import duration from "dayjs/plugin/duration";
import { MAINTENANCE_RESOLUTIONS } from "features/Rent/constants";

dayjs.extend(duration);

const formatTimeDuration = (timeInMs = 0) => {
  if (timeInMs === 0) return 0;
  let day = dayjs.duration(timeInMs);

  const years = Math.floor(day.asYears());
  day = day.subtract(years, "year");

  const days = Math.floor(day.asDays());
  day = day.subtract(days, "day");

  const hours = day.hours();
  const minutes = day.minutes();

  return [
    years && `${years}y`,
    days && `${days}d`,
    hours && `${hours}h`,
    minutes && `${minutes}m`,
  ]
    .filter(Boolean)
    .join(" ");
};

// useCalculateMaintenanceDetails ...
// defines a function that is used to calculate maintenance details
export const useCalculateMaintenanceDetails = (
  data = [],
  totalRentalIncomeForYr = 0,
) => {
  const openMaintenanceRecords = data?.filter(
    (record) => record.status !== MAINTENANCE_RESOLUTIONS.Completed.action,
  );

  const isRecentRecord = data?.some(
    (record) =>
      dayjs().diff(dayjs(record.createdOn), "day") <= 7 &&
      record.status !== MAINTENANCE_RESOLUTIONS.Completed.action,
  );

  const oldestMaintenanceRecord =
    data?.length > 1
      ? data.reduce((oldest, current) =>
          dayjs(current?.updatedOn).isBefore(oldest?.updatedOn)
            ? current
            : oldest,
        )
      : data?.length === 1
        ? data[0]
        : null;

  const totalSpentCurrentYear = data?.reduce((acc, el) => {
    const issueCreatedThisYr = dayjs(el?.createdOn).isSame(dayjs(), "year");
    if (
      el?.status === MAINTENANCE_RESOLUTIONS.Completed.action &&
      issueCreatedThisYr
    ) {
      acc += Number(el?.cost) || 0;
    }

    return acc;
  }, 0);

  const totalSpentPreviousYear = data?.reduce((acc, el) => {
    const issueCreatedPastYr = dayjs(el?.createdOn).isSame(
      dayjs().subtract(1, "year"),
      "year",
    );
    if (
      el?.status === MAINTENANCE_RESOLUTIONS.Completed.action &&
      issueCreatedPastYr
    ) {
      acc += Number(el?.cost) || 0;
    }

    return acc;
  }, 0);

  const combinedResolutionTime = data?.reduce((acc, el) => {
    if (el?.status === MAINTENANCE_RESOLUTIONS.Completed.action) {
      const totalTimeTaken = dayjs(el?.updatedOn).diff(el?.createdOn);
      acc += totalTimeTaken;
    }

    return acc;
  }, 0);

  const costRentRatio = totalSpentCurrentYear / totalRentalIncomeForYr;

  const completedMaintenanceTasks = data?.filter(
    (record) => record.status === MAINTENANCE_RESOLUTIONS.Completed.action,
  );

  const averageResolutionTime =
    combinedResolutionTime / completedMaintenanceTasks?.length || 0;

  return {
    isRecentRecord: isRecentRecord,
    openMaintenanceRecords: openMaintenanceRecords,
    totalSpentCurrentYear: totalSpentCurrentYear || 0,
    totalSpentPreviousYear: totalSpentPreviousYear || 0,
    costRentRatio: costRentRatio || 0,
    averageResolutionTime: formatTimeDuration(averageResolutionTime),
    latestUpdatedOn: oldestMaintenanceRecord?.updatedOn,
  };
};
