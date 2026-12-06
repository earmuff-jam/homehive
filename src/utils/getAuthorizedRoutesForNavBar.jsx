export const getAuthorizedRoutesForNavBar = (draftRoutes = []) => {
  if (!draftRoutes) return [];
  return draftRoutes.filter(({ config }) => Boolean(config.displayInNavBar));
};
