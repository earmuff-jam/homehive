export function getIsValidFeatureFlagsForRoutes(
  validRouteFlags = [],
  requiredFlags = [],
) {
  const isRequired = requiredFlags?.every((routeFeature) => {
    return validRouteFlags?.get(routeFeature);
  });
  return isRequired;
}
