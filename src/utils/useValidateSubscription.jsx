import dayjs from "dayjs";

import { PAYMENT_STATUS } from "features/Rent/constants";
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
      selectedSubscription?.subscriptionStatus === PAYMENT_STATUS.Paid;
    return isValid;
  } else {
    return true;
  }
};
