import { getAuthorizedFeatureFlags } from "src/utils/getAuthorizedFeatureFlags";

export const getIsSelectedFeatureEnabled = (feature) => {
  const enabledFeaturesMap = getAuthorizedFeatureFlags();
  return enabledFeaturesMap?.get(feature) || false;
};
