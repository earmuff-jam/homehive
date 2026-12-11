export const getApproxDistance = (lat1, lon1, lat2, lon2) => {
  const RadiusOfEarthInMeters = 6371e3;
  const deltaOfLattitudePointA = (lat1 * Math.PI) / 180;
  const deltaOfLattitudePointB = (lat2 * Math.PI) / 180;
  const actualDeltaForLattitude = ((lat2 - lat1) * Math.PI) / 180;
  const actualDeltaForLongitude = ((lon2 - lon1) * Math.PI) / 180;

  const combinedDifference =
    Math.sin(actualDeltaForLattitude / 2) *
      Math.sin(actualDeltaForLattitude / 2) +
    Math.cos(deltaOfLattitudePointA) *
      Math.cos(deltaOfLattitudePointB) *
      Math.sin(actualDeltaForLongitude / 2) *
      Math.sin(actualDeltaForLongitude / 2);
  const updatedChange =
    2 *
    Math.atan2(
      Math.sqrt(combinedDifference),
      Math.sqrt(1 - combinedDifference),
    );

  const distance = RadiusOfEarthInMeters * updatedChange; // in meters
  return distance;
};
