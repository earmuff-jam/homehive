import { MODES_OF_TRANSPORT } from "features/Rent/constants";

export const getEstimatedTravelTime = (distanceInMeters, mode) => {
  const distanceInKm = distanceInMeters / 1000;
  const timeInHours = distanceInKm / MODES_OF_TRANSPORT[mode];
  const timeInMinutes = Math.round(timeInHours * 60);

  return {
    minutes: timeInMinutes,
    formatted:
      timeInMinutes < 60
        ? `${timeInMinutes} min`
        : `${Math.floor(timeInMinutes / 60)}h ${timeInMinutes % 60}m`,
  };
};
