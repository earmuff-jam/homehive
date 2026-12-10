import React, { forwardRef, useMemo } from "react";

import { useLocation } from "react-router-dom";

import { Button } from "@mui/material";
import { useButtonAnalytics } from "hooks/useButtonAnalytics";
import { FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsBasePlanUser } from "src/utils/getIsBasePlanUser";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";

const analyticsEnabled = getIsSelectedFeatureEnabled(
  FEATURE_FLAG_CONSTANTS.Analytics,
);

const AButton = forwardRef(function AButton(
  { label, onClick = () => {}, loading = false, disabled = false, ...rest },
  ref,
) {
  const location = useLocation();
  const starterPlanUser = getIsBasePlanUser(location.pathname);

  const buttonAnalytics = useButtonAnalytics();

  const shouldDisableClick = useMemo(() => {
    if (starterPlanUser) {
      return true;
    }
    return disabled;
  }, [starterPlanUser, disabled]);

  const handleClick = (ev) => {
    analyticsEnabled && buttonAnalytics?.(label);
    if (typeof onClick === "function") {
      onClick?.(ev);
    }
  };

  return (
    <Button
      ref={ref}
      onClick={handleClick}
      loading={loading}
      disabled={shouldDisableClick}
      {...rest}
    >
      {label}
    </Button>
  );
});

export default AButton;
