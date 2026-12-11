import dayjs from "dayjs";

import { PaidRentStatusEnumValue } from "features/Rent/utils";
import { Role } from "src/constants";

export const useValidateSubscription = (
  selectedSubscription = {},
  role = "",
  userCreatedOn,
) => {
  if (role === Role.Owner) {
    if (Object.keys(selectedSubscription).length <= 0) return false;

    const withinTrial =
      selectedSubscription?.isFirstSubscriptionForCustomer &&
      dayjs().isBefore(dayjs(userCreatedOn).add(7, "days"));

    if (
      !withinTrial &&
      (!selectedSubscription.subscriptionStatus ||
        !selectedSubscription.stripeSubscriptionId)
    ) {
      return false;
    }

    withinTrial &&
      console.debug("User subscription is within trial version of Rental App.");
    const isValid =
      withinTrial ||
      role !== Role.Owner ||
      selectedSubscription?.subscriptionStatus === PaidRentStatusEnumValue;
    return isValid;
  } else {
    return true;
  }
};
