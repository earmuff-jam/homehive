import React from "react";

import {
  DirectionsBikeRounded,
  DirectionsWalkRounded,
  DriveEtaRounded,
} from "@mui/icons-material";
import { Stack, Typography } from "@mui/material";
import IconTypes from "features/Rent/components/PropertyMap/IconTypes";
import { getApproxDistance } from "features/Rent/utils/getApproxDistance";
import { getEstimatedTravelTime } from "features/Rent/utils/getEstimatedTravelTime";
import { getFormattedDistance } from "features/Rent/utils/getFormattedDistance";

const MapPopupDetails = ({
  selectedAmenity,
  propertyLocation = { lat: 0, lon: 0 },
}) => {
  if (!selectedAmenity) return null;

  const distance = getApproxDistance(
    propertyLocation?.lat,
    propertyLocation?.lon,
    selectedAmenity?.lat,
    selectedAmenity?.lon,
  );
  return (
    <Stack padding={1}>
      <Stack direction="row" spacing={1} marginY={1}>
        <IconTypes type={selectedAmenity?.type} />
        <Typography variant="subtitle2" fontSize="0.675rem" fontWeight="bold">
          {selectedAmenity?.name}
        </Typography>
      </Stack>
      <Typography variant="caption" fontSize="0.675rem" gutterBottom>
        {getFormattedDistance(distance)}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="flex-end">
        <DirectionsWalkRounded fontSize="small" color="info" />
        <Typography variant="caption" fontSize="0.575rem">
          {getEstimatedTravelTime(distance, "walking").formatted} walk
        </Typography>
      </Stack>
      <Stack direction="row" spacing={1} alignItems="flex-end">
        <DirectionsBikeRounded fontSize="small" color="success" />
        <Typography variant="caption" fontSize="0.575rem">
          {getEstimatedTravelTime(distance, "biking").formatted} bike
        </Typography>
      </Stack>
      <Stack direction="row" spacing={1} alignItems="flex-end">
        <DriveEtaRounded fontSize="small" color="error" />
        <Typography variant="caption" fontSize="0.575rem">
          {getEstimatedTravelTime(distance, "cityDriving").formatted} by car
        </Typography>
      </Stack>
    </Stack>
  );
};

export default MapPopupDetails;
