import {
  AssignmentLateRounded,
  BubbleChartOutlined,
  PaidRounded,
} from "@mui/icons-material";
import {
  CompleteRentStatusEnumValue,
  ManualRentStatusEnumValue,
  PaidRentStatusEnumValue,
} from "features/Rent/utils";
import { getNumberOfDaysPastDue } from "features/Rent/utils/getNumberOfDaysPastDue";

// getLabelColorCurrentMonth ...
// defines a function that returns a specific color and label based on params and gracePeriod. if rent is paid, returns a success else if rent is past grace period, returns a error. if rent is pre-grace period, ignore first month since the tenant is not staying just yet, return a secondary label
export const getLabelColorCurrentMonth = (startDate, rent, gracePeriod = 3) => {
  const now = dayjs();
  const start = dayjs(startDate);

  // early exit if tenant is created for a future date
  if (start.isAfter(now)) {
    return {
      color: "info",
      label: "Proration period",
      icon: <AssignmentLateRounded />,
    };
  }

  const { value: isPastGracePeriod } = getNumberOfDaysPastDue(
    startDate,
    gracePeriod,
  );

  const isRentForCurrentMonthPaid = [
    PaidRentStatusEnumValue,
    CompleteRentStatusEnumValue,
    ManualRentStatusEnumValue,
  ].includes(rent?.status.toLowerCase());

  if (isRentForCurrentMonthPaid) {
    return { color: "success", label: "Paid", icon: <PaidRounded /> };
  }

  if (isPastGracePeriod) {
    return {
      color: "error",
      label: "Past due",
      icon: <AssignmentLateRounded />,
    };
  } else if (!isPastGracePeriod) {
    return {
      color: "secondary",
      label: "Grace Period",
      icon: <BubbleChartOutlined />,
    };
  }
};
