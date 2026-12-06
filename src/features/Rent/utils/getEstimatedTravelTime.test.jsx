import { getEstimatedTravelTime } from "./getEstimatedTravelTime";
import { MODES_OF_TRANSPORT } from "features/Rent/constants";
import { describe, expect, it } from "vitest";

describe("getEstimatedTravelTime", () => {
  it("should calculate estimated travel time in minutes", () => {
    const distanceInMeters = 1000;
    const mode = Object.keys(MODES_OF_TRANSPORT)[0];

    const result = getEstimatedTravelTime(distanceInMeters, mode);

    const expectedMinutes = Math.round((1 / MODES_OF_TRANSPORT[mode]) * 60);

    expect(result.minutes).toBe(expectedMinutes);
  });

  it("should format travel time in minutes when less than 60 minutes", () => {
    const mode = Object.keys(MODES_OF_TRANSPORT)[0];
    const distanceInMeters = 1000;

    const result = getEstimatedTravelTime(distanceInMeters, mode);

    expect(result.formatted).toBe(`${result.minutes} min`);
  });

  it("should format travel time in hours and minutes when 60 minutes or more", () => {
    const mode = Object.keys(MODES_OF_TRANSPORT)[0];
    const distanceInMeters = MODES_OF_TRANSPORT[mode] * 1000;

    const result = getEstimatedTravelTime(distanceInMeters, mode);

    expect(result.minutes).toBe(60);
    expect(result.formatted).toBe("1h 0m");
  });

  it("should return the correct formatted time for hours and remaining minutes", () => {
    const mode = Object.keys(MODES_OF_TRANSPORT)[0];
    const distanceInMeters = MODES_OF_TRANSPORT[mode] * 1000 * 1.5;

    const result = getEstimatedTravelTime(distanceInMeters, mode);

    expect(result.minutes).toBe(90);
    expect(result.formatted).toBe("1h 30m");
  });

  it("should return zero minutes for zero distance", () => {
    const mode = Object.keys(MODES_OF_TRANSPORT)[0];

    const result = getEstimatedTravelTime(0, mode);

    expect(result).toEqual({
      minutes: 0,
      formatted: "0 min",
    });
  });
});
