import React from "react";

import {
  DashboardCustomizeRounded,
  DashboardRounded,
  EditRounded,
  Person2Rounded,
  PictureAsPdfRounded,
  QuestionAnswerRounded,
  ReceiptRounded,
} from "@mui/icons-material";
import {
  EditInvoiceRoutePath,
  EditInvoiceRouteUri,
  FEATURE_FLAG_CONSTANTS,
  FaqRoutePath,
  InvoiceAppFaqRouteUri,
  InvoiceDashboardRoutePath,
  InvoiceDashboardRouteUri,
  ReceiverInforamtionRoutePath,
  ReceiverInforamtionRouteUri,
  SenderInforamtionRoutePath,
  SenderInforamtionRouteUri,
  ViewInvoiceRoutePath,
  ViewInvoiceRouteUri,
} from "src/constants";

const Dashboard = React.lazy(
  () => import("features/Invoice/components/Dashboard/Dashboard"),
);
const EditPdf = React.lazy(
  () => import("features/Invoice/components/EditPdf/EditPdf"),
);
const PdfViewer = React.lazy(
  () => import("features/Invoice/components/PdfViewer/PdfViewer"),
);
const ReceiverInfo = React.lazy(
  () => import("features/Invoice/components/ReceiverInfo/ReceiverInfo"),
);
const SenderInfo = React.lazy(
  () => import("features/Invoice/components/SenderInfo/SenderInfo"),
);
const Faq = React.lazy(() => import("features/Invoice/components/Faq/Faq"));

// InvoiceAppRoutes ...
export const InvoiceAppRoutes = [
  {
    id: 1,
    label: "Dashboard",
    path: InvoiceDashboardRoutePath,
    routeUri: InvoiceDashboardRouteUri,
    element: <Dashboard />,
    icon: <DashboardCustomizeRounded fontSize="small" />,
    requiredFlags: [FEATURE_FLAG_CONSTANTS.Invoicer],
    config: {
      breadcrumb: {
        value: "View Dashboard",
        icon: <DashboardRounded fontSize="small" />,
      },
      isLoggedInFeature: false,
      displayInNavBar: true,
      displayHelpSelector: true,
      displayPrintSelector: false,
    },
  },
  {
    id: 2,
    label: "View Invoice",
    path: ViewInvoiceRoutePath,
    routeUri: ViewInvoiceRouteUri,
    element: <PdfViewer />,
    icon: <PictureAsPdfRounded fontSize="small" />,
    requiredFlags: [FEATURE_FLAG_CONSTANTS.Invoicer],
    config: {
      breadcrumb: {
        value: "View Invoice",
        icon: <ReceiptRounded fontSize="small" />,
      },
      isLoggedInFeature: false,
      displayInNavBar: true,
      displayHelpSelector: true,
      displayPrintSelector: true,
    },
  },
  {
    id: 3,
    label: "Edit Invoice",
    path: EditInvoiceRoutePath,
    routeUri: EditInvoiceRouteUri,
    element: <EditPdf />,
    icon: <EditRounded fontSize="small" />,
    requiredFlags: [FEATURE_FLAG_CONSTANTS.Invoicer],
    config: {
      breadcrumb: {
        value: "Edit Invoice",
        icon: <EditRounded fontSize="small" />,
      },
      isLoggedInFeature: false,
      displayInNavBar: true,
      displayHelpSelector: true,
      displayPrintSelector: false,
    },
  },
  {
    id: 4,
    label: "Sender",
    path: SenderInforamtionRoutePath,
    routeUri: SenderInforamtionRouteUri,
    element: <SenderInfo />,
    icon: <Person2Rounded fontSize="small" />,
    requiredFlags: [FEATURE_FLAG_CONSTANTS.Invoicer],
    config: {
      breadcrumb: {
        value: "Sender Information",
        icon: <Person2Rounded fontSize="small" />,
      },
      isLoggedInFeature: false,
      displayInNavBar: true,
      displayHelpSelector: true,
      displayPrintSelector: false,
    },
  },
  {
    id: 5,
    label: "Receiver",
    path: ReceiverInforamtionRoutePath,
    routeUri: ReceiverInforamtionRouteUri,
    element: <ReceiverInfo />,
    icon: <Person2Rounded fontSize="small" />,
    requiredFlags: [FEATURE_FLAG_CONSTANTS.Invoicer],
    config: {
      breadcrumb: {
        value: "Receiver Information",
        icon: <Person2Rounded fontSize="small" />,
      },
      isLoggedInFeature: false,
      displayInNavBar: true,
      displayHelpSelector: true,
      displayPrintSelector: false,
    },
  },
  {
    id: 6,
    label: "Help Center",
    path: FaqRoutePath,
    routeUri: InvoiceAppFaqRouteUri,
    element: <Faq />,
    icon: <QuestionAnswerRounded fontSize="small" />,
    requiredFlags: [FEATURE_FLAG_CONSTANTS.Invoicer],
    config: {
      breadcrumb: {
        value: "Invoice App Help Center",
        icon: <QuestionAnswerRounded fontSize="small" />,
      },
      isLoggedInFeature: false,
      displayInNavBar: true,
      displayHelpSelector: false,
      displayPrintSelector: false,
    },
  },
];
