// getNumberOfDaysPastDue ...
import dayjs from "dayjs";

// defines a function that returns an object { value: boolean, count: number }. if rent is pre-grace period, ignore first month else if tenant is created for a future date, ignore all calculations
export const getNumberOfDaysPastDue = (startDate, gracePeriod = 3) => {
  const now = dayjs();
  const start = dayjs(startDate);
  const isFirstMonthRenting = start.isSame(now, "month");

  // early exit if tenant is created for a future date
  if (start.isAfter(now)) {
    return { value: false, count: 0 };
  }

  const formattedGracePeriodInDateTime = now
    .startOf("month")
    .add(gracePeriod, "day");

  const unitOfMeasurement = isFirstMonthRenting ? "day" : "day";

  const isPastGracePeriod = now.isAfter(
    formattedGracePeriodInDateTime,
    unitOfMeasurement,
  );

  const daysPastGracePeriod = isFirstMonthRenting
    ? now.diff(start.startOf("day"), "day")
    : now.diff(formattedGracePeriodInDateTime.startOf("day"), "day");

  return { value: isPastGracePeriod, count: daysPastGracePeriod };
};
