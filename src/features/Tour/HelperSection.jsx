import React from "react";

import { Box, Typography } from "@mui/material";
import {
  EsignAppFaqRouteUri,
  InvoiceAppFaqRouteUri,
  MainEsignAppRouteUri,
  MainInvoiceAppRouteUri,
  MainRentAppRouteUri,
  RentAppFaqRouteUri,
} from "src/constants";

export const HelperSection = () => {
  const handleClick = (to = "") => {
    if (to) {
      window.location.href = to;
      return;
    } else {
      const existingLocation = window.location.href;
      if (existingLocation.includes(MainRentAppRouteUri)) {
        window.location.href = RentAppFaqRouteUri;
        return;
      } else if (existingLocation.includes(MainInvoiceAppRouteUri)) {
        window.location.href = InvoiceAppFaqRouteUri;
        return;
      } else if (existingLocation.includes(MainEsignAppRouteUri)) {
        window.location.href = EsignAppFaqRouteUri;
        return;
      } else {
        return;
      }
    }
  };

  return (
    <Typography variant="caption">
      &nbsp;View&nbsp;
      <Box
        component="span"
        onClick={() => handleClick("/notes")}
        sx={{
          color: "primary.main",
          cursor: "pointer",
          textDecoration: "underline",
        }}
        role="link"
        tabIndex={0}
      >
        Release Notes&nbsp;
      </Box>
      to stay up to date with all the latest features. Stuck in a problem?
      Visit&nbsp;
      <Box
        component="span"
        onClick={() => handleClick()}
        sx={{
          color: "primary.main",
          cursor: "pointer",
          textDecoration: "underline",
        }}
        role="link"
        tabIndex={0}
      >
        FAQ&nbsp;
      </Box>
      to view our frequently asked questions.
    </Typography>
  );
};
