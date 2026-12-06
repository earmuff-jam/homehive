import React from "react";

import { Route } from "react-router-dom";

import AuthenticationGuard from "features/Auth/AuthenticationGuard";
import SubscriptionGuard from "features/Rent/components/Subscription/SubscriptionGuard";
import { getAuthorizedFeatureFlags } from "src/utils/getAuthorizedFeatureFlags";
import { getIsValidFeatureFlagsForRoutes } from "src/utils/getIsValidFeatureFlagsForRoutes";

export function getRoutes(draftRoutes = []) {
  const validRouteFlags = getAuthorizedFeatureFlags();

  return draftRoutes
    .map(({ path, element, requiredFlags = [], config = {} }) => {
      const isRouteValid = getIsValidFeatureFlagsForRoutes(
        validRouteFlags,
        requiredFlags,
      );
      if (!isRouteValid) return null;
      const requiresLogin = Boolean(config.isLoggedInFeature);
      const requiresSubscription = Boolean(
        config.isProtectedBySubscriptionGuard,
      );

      const wrappedEl = requiresLogin ? (
        <AuthenticationGuard>
          {requiresSubscription ? (
            <SubscriptionGuard>{element}</SubscriptionGuard>
          ) : (
            element
          )}
        </AuthenticationGuard>
      ) : (
        element
      );

      return <Route key={path} path={path} element={wrappedEl} />;
    })
    .filter(Boolean);
}
