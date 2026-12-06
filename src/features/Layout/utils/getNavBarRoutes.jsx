import { getAuthorizedFeatureFlags } from "src/utils/getAuthorizedFeatureFlags";
import { getIsValidFeatureFlagsForRoutes } from "src/utils/getIsValidFeatureFlagsForRoutes";

export const getNavBarRoutes = (routes = [], user) => {
  const validRouteFlags = getAuthorizedFeatureFlags();

  return routes.filter(({ requiredFlags, config }) => {
    const isRouteValid = getIsValidFeatureFlagsForRoutes(
      validRouteFlags,
      requiredFlags,
    );
    if (!isRouteValid) return false;

    const invalidRoles = config?.invalidRoles || [];
    if (invalidRoles.length > 0 && invalidRoles.includes(user?.role))
      return false;

    const requiresLogin = Boolean(config?.isLoggedInFeature);
    if (requiresLogin && !user?.uid) return false;

    return true;
  });
};
