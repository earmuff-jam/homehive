import { MainRentAppRouteUri } from "src/constants";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export const getIsBasePlanUser = (pathname = "") => {
  if (pathname.includes(MainRentAppRouteUri)) {
    const user = getLoggedInUser();
    if (!user?.role) return true;
  }
  return false;
};
