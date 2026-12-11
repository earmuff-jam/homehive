import React, { forwardRef } from "react";

import { useLocation } from "react-router-dom";

import { IconButton } from "@mui/material";
import { useButtonAnalytics } from "hooks/useButtonAnalytics";
import { FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsBasePlanUser } from "src/utils/getIsBasePlanUser";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";

const analyticsEnabled = getIsSelectedFeatureEnabled(
  FEATURE_FLAG_CONSTANTS.Analytics,
);

const AIconButton = forwardRef(function AIconButton(
  { label, ariaLabel = "Generic Icon button", onClick = () => {}, ...rest },
  ref,
) {
  const location = useLocation();
  const starterPlanUser = getIsBasePlanUser(location.pathname);

  const buttonAnalytics = useButtonAnalytics();

  const handleClick = (ev) => {
    analyticsEnabled && buttonAnalytics?.(label);
    onClick?.(ev);
  };

  return (
    <IconButton
      ref={ref}
      aria-label={ariaLabel}
      onClick={handleClick}
      disabled={starterPlanUser}
      {...rest}
    >
      {label}
    </IconButton>
  );
});

export default AIconButton;
