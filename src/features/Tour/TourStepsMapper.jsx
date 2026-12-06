import React from "react";

import { HelperSection } from "features/Tour/HelperSection";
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
import { getHelperSentences } from "features/Tour/utils/getHelperSentences";
import {
  EditInvoiceRouteUri,
  InvoiceDashboardRouteUri,
  PropertiesReportingRouteUri,
  PropertiesRouteUri,
  PropertyRouteUri,
  ReceiverInforamtionRouteUri,
  RentalRouteUri,
  SenderInforamtionRouteUri,
  SettingsRouteUri,
  ViewEsignRouteUri,
  ViewInvoiceRouteUri,
} from "src/constants";

export const TourStepsMapper = {
  [ViewInvoiceRouteUri]: {
    element: (
      <>
        {getHelperSentences("view / print", "invoices")}
        <HelperSection />
      </>
    ),
    start: 0,
    end: ViewPdfHelpSteps.length,
  },
  [EditInvoiceRouteUri]: {
    element: (
      <>
        {getHelperSentences("edit / update", "invoices")}
        <HelperSection />
      </>
    ),
    start: ViewPdfHelpSteps.length,
    end: ViewPdfHelpSteps.length + EditPdfHelpSteps.length,
  },
  [SenderInforamtionRouteUri]: {
    element: (
      <>
        {getHelperSentences("edit / update", "sender information")}
        <HelperSection />
      </>
    ),
    start: ViewPdfHelpSteps.length + EditPdfHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length,
  },
  [ReceiverInforamtionRouteUri]: {
    element: (
      <>
        {getHelperSentences("edit / update ", "reciever information")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length,
  },
  [InvoiceDashboardRouteUri]: {
    element: (
      <>
        {getHelperSentences("interpret", "the dashboard")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length,
  },
  [SettingsRouteUri]: {
    element: (
      <>
        {getHelperSentences(
          "edit / update",
          "your information and email templates",
        )}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length,
  },
  [RentalRouteUri]: {
    element: (
      <>
        {getHelperSentences("view", "your rental property details")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length,
  },
  [PropertyRouteUri]: {
    element: (
      <>
        {getHelperSentences("view", "your property details")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length,
  },
  [PropertiesRouteUri]: {
    element: (
      <>
        {getHelperSentences("view", "your property details")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length +
      MyPropertiesListHelpSteps.length,
  },
  [ViewEsignRouteUri]: {
    element: (
      <>
        {getHelperSentences("edit or send", "electronic signature")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length +
      MyPropertiesListHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length +
      MyPropertiesListHelpSteps.length +
      EsignHelpSteps.length,
  },
  [PropertiesReportingRouteUri]: {
    element: (
      <>
        {getHelperSentences("view", "reports about your active properties")}
        <HelperSection />
      </>
    ),
    start:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length +
      MyPropertiesListHelpSteps.length +
      EsignHelpSteps.length,
    end:
      ViewPdfHelpSteps.length +
      EditPdfHelpSteps.length +
      SenderInfoHelpSteps.length +
      ReceiverInfoHelpSteps.length +
      DashboardHelpSteps.length +
      SettingsHelpSteps.length +
      RentalHelpSteps.length +
      MyPropertyHelpSteps.length +
      MyPropertiesListHelpSteps.length +
      EsignHelpSteps.length +
      ReportingAndStatisticsSteps.length,
  },
};
