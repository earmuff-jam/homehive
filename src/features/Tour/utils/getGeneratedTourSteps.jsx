import React from "react";

import { Typography } from "@mui/material";
import {
  DashboardHelpSteps,
  EditPdfHelpSteps,
  EsignHelpSteps,
  MyPropertiesListHelpSteps,
  MyPropertyHelpSteps,
  ReceiverInfoHelpSteps,
  RentalHelpSteps,
  ReportingAndStatisticsSteps,
  SenderInfoHelpSteps,
  SettingsHelpSteps,
  ViewPdfHelpSteps,
} from "features/Tour/constants";

const generateTourSteps = (staticSteps, prefix) => {
  return staticSteps.map(({ element }, index) => ({
    id: index,
    selector: `[data-tour="${prefix}-${index}"]`,
    content: (
      <Typography
        variant="subtitle2"
        sx={{ padding: "0.2rem" }}
        padding="0.2rem"
      >
        {element}
      </Typography>
    ),
  }));
};

export const getGeneratedTourSteps = [
  ...generateTourSteps(ViewPdfHelpSteps, "view-pdf"),
  ...generateTourSteps(EditPdfHelpSteps, "edit-pdf"),
  ...generateTourSteps(SenderInfoHelpSteps, "sender"),
  ...generateTourSteps(ReceiverInfoHelpSteps, "reciever"),
  ...generateTourSteps(DashboardHelpSteps, "dashboard"),
  ...generateTourSteps(SettingsHelpSteps, "settings"),
  ...generateTourSteps(RentalHelpSteps, "rental"),
  ...generateTourSteps(MyPropertyHelpSteps, "property"),
  ...generateTourSteps(MyPropertiesListHelpSteps, "properties"),
  ...generateTourSteps(EsignHelpSteps, "esign"),
  ...generateTourSteps(ReportingAndStatisticsSteps, "report-stats"),
];
