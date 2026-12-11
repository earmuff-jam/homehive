import React from "react";

import {
  AccountBalanceRounded,
  ApartmentRounded,
  BuildCircleRounded,
  BusinessRounded,
  CastleRounded,
  Diversity3Rounded,
  EngineeringRounded,
  GroupsRounded,
  HandymanRounded,
  HomeWorkRounded,
  LocationCityRounded,
  MilitaryTechRounded,
  MonetizationOnRounded,
  PeopleAltRounded,
  PersonAddAlt1Rounded,
  SavingsRounded,
  WorkspacePremiumRounded,
} from "@mui/icons-material";

// Enum Constants ...
export const AddPropertyTextString = "ADD_PROPERTY";
export const AddRentRecordsTextString = "ADD_RENT_RECORDS";
export const AddMaintenanceRecordTextString = "ADD_MAINTENANCE_RECORD";

export const FILE_MAX_SIZE_MB = 5;
export const FILE_UPLOAD_STATUS = {
  Waiting: "waiting",
  Uploading: "uploading",
  Uploaded: "uploaded",
  Failed: "failed",
};

export const STRIPE_PAYMENT_VALUE = "card_payment";
export const CASH_APP_PAYMENT_VALUE = "cash_app";

export const CASH_APP_BASE_URL = "https://cash.app/";

export const PAYMENT_TYPE = {
  Stripe: {
    id: 1,
    method: "stripe",
    value: "card_payment",
    buttonLabel: "Pay with Card",
  },
  CashApp: {
    id: 2,
    value: "cash_app",
    method: "cash_app",
    buttonLabel: "Pay with Cashapp",
  },
};

export const PAYMENT_STATUS = {
  Paid: "paid",
  Intent: "intent",
  Manual: "manual",
  Complete: "complete",
};

export const QUICK_ACTIONS_MENU_OPTIONS = {
  CreateInvoice: "Create Invoice",
  PaymentReminder: "Payment Reminder",
  OnetimePayment: "Onetime Payment",
  SendDefaultInvoice: "Send Default Invoice",
  RenewLease: "Renew Lease",
};

export const EMAIL_SERVICE_NOTIFICATION_TYPE = {
  User: {
    AddNotice: "Add Notice",
    UpdateNotice: "Update Notice",
    RemoveNotice: "Remove Notice",
  },
  Payment: {
    AddNotice: "Add Notice",
    UpdateNotice: "Update Notice",
  },
  Maintenance: {
    AddNotice: "Add Notice",
    UpdateNotice: "Update Notice",
  },
};

export const MODES_OF_TRANSPORT = {
  walking: 5,
  biking: 15,
  cityDriving: 40,
};

// RentalPaymentEnumValues ...
// rental payment enum values for created records
export const RentalPaymentEnumValues = {
  [CASH_APP_PAYMENT_VALUE]: "Cash App",
  [STRIPE_PAYMENT_VALUE]: "Card Payment",
};

// DefaultRentPaymentOptions ...
// defines the default payment options
export const DefaultRentPaymentOptions = [
  {
    id: 1,
    label: "Pay with Card",
    value: STRIPE_PAYMENT_VALUE,
  },
  {
    id: 2,
    label: "Pay with Cashapp",
    value: CASH_APP_PAYMENT_VALUE,
  },
];

// DefaultLeaseTermOptions ...
export const DefaultLeaseTermOptions = [
  {
    id: 1,
    value: "1m",
    amount: "1",
    label: "1 month",
  },
  {
    id: 2,
    value: "2m",
    amount: 2,
    label: "2 months",
  },
  {
    id: 3,
    value: "3m",
    amount: 3,
    label: "3 months",
  },
  {
    id: 4,
    value: "6m",
    amount: 6,
    label: "6 months",
  },
  {
    id: 5,
    value: "1y",
    amount: 12,
    label: "1 year",
  },
  {
    id: 6,
    value: "2y",
    amount: 24,
    label: "2 years",
  },
];

// DefaultAccordionOptions ...
// defines the default accordion options
export const DefaultAccordionOptions = [
  {
    id: 1,
    label: "Vacancy & Occupancy",
  },
  {
    id: 2,
    label: "Lease Health",
  },
  {
    id: 3,
    label: "Rent Collection",
  },
  {
    id: 4,
    label: "Maintenance",
  },
];

export const MAINTENANCE_RESOLUTIONS = {
  Created: {
    id: 1,
    label: "Created",
    action: "Created",
  },
  Pending: {
    id: 2,
    label: "Pending",
    action: "Pending",
  },
  InProgress: {
    id: 3,
    label: "In progress",
    action: "Inprogress",
  },
  Incomplete: {
    id: 4,
    label: "Incomplete",
    action: "Incomplete",
  },
  Completed: {
    id: 5,
    label: "Completed",
    action: "Completed",
  },
};

export const MAINTENANCE_CATEGORIES = [
  {
    id: 1,
    label: "Plumbing",
  },
  {
    id: 2,
    label: "HVAC",
  },
  {
    id: 3,
    label: "Electrical",
  },
  {
    id: 4,
    label: "Appliances",
  },
  {
    id: 5,
    label: "Exterior",
  },
  {
    id: 6,
    label: "Pest Control",
  },
  {
    id: 7,
    label: "General Repair",
  },
];

export const STARTER_PLAN_PRODUCT_NAME = "Monthly Starter Plan";
export const PROFESSIONAL_PLAN_PRODUCT_NAME = "Monthly Professional Plan";
export const ENTERPRISE_PLAN_PRODUCT_NAME = "Monthly Enterprise Plan";

export const AUTHORIZED_MAX_PROPERTIES_LIMIT = {
  [STARTER_PLAN_PRODUCT_NAME]: 2,
  [PROFESSIONAL_PLAN_PRODUCT_NAME]: 10,
  [ENTERPRISE_PLAN_PRODUCT_NAME]: 20,
};

export const PROPERTIES_BADGES = {
  1: {
    value: "first_property",
    title: "First Property",
    description: "Added your first property",
    icon: <HomeWorkRounded fontSize="small" sx={{ color: "#F4B942" }} />,
  },
  5: {
    value: "five_properties",
    title: "Growing Portfolio",
    description: "Added 5 properties",
    icon: <ApartmentRounded fontSize="small" sx={{ color: "#F4B942" }} />,
  },
  10: {
    value: "ten_properties",
    title: "Portfolio Builder",
    description: "Added 10 properties",
    icon: <BusinessRounded fontSize="small" sx={{ color: "#F4B942" }} />,
  },
  25: {
    value: "twenty_five_properties",
    title: "Property Pro",
    description: "Built a portfolio of 25 properties",
    icon: <LocationCityRounded fontSize="small" sx={{ color: "#F4B942" }} />,
  },
  50: {
    value: "fifty_properties",
    title: "Portfolio Powerhouse",
    description: "Built a portfolio of 50 properties",
    icon: <CastleRounded fontSize="small" sx={{ color: "#F4B942" }} />,
  },
};

export const RENT_INCOME_BADGES = {
  1: {
    value: "first_rental_income",
    title: "First Rental Income",
    description: "Generated your first rental income",
    icon: <MonetizationOnRounded fontSize="small" sx={{ color: "#9466D8" }} />,
  },
  5: {
    value: "five_rental_income",
    title: "Fifth Rental Income",
    description: "Generated your fifth rental income",
    icon: <SavingsRounded fontSize="small" sx={{ color: "#9466D8" }} />,
  },
  10: {
    value: "ten_rental_income",
    title: "Tenth Rental Income",
    description: "Generated your tenth rental income",
    icon: <AccountBalanceRounded fontSize="small" sx={{ color: "#9466D8" }} />,
  },
  25: {
    value: "twenty_five_rental_income",
    title: "Twenty fifth Rental Income",
    description: "Generated your twenty fifth rental income",
    icon: (
      <WorkspacePremiumRounded fontSize="small" sx={{ color: "#9466D8" }} />
    ),
  },
};

export const ASSOCIATED_TENANT_BADGES = {
  1: {
    value: "first_tenant",
    title: "First Associated Tenant",
    description: "Associated your first tenant",
    icon: <PersonAddAlt1Rounded fontSize="small" sx={{ color: "#2EAD75" }} />,
  },
  5: {
    value: "five_tenant",
    title: "Fifth Associated Tenant",
    description: "Associated your fifth tenant",
    icon: <PeopleAltRounded fontSize="small" sx={{ color: "#2EAD75" }} />,
  },
  10: {
    value: "ten_tenant",
    title: "Tenth Associated Tenant",
    description: "Associated your tenth tenant",
    icon: <GroupsRounded fontSize="small" sx={{ color: "#2EAD75" }} />,
  },
  25: {
    value: "twenty_five_tenant",
    title: "Twenty fifth Associated Tenant",
    description: "Associated your twenty-fifth tenant",
    icon: <Diversity3Rounded fontSize="small" sx={{ color: "#2EAD75" }} />,
  },
};

export const COMPLETED_MAINTENANCE_BADGES = {
  1: {
    value: "first_maintenance",
    title: "First Maintenace Request Completed",
    description: "Completed your first maintenance request",
    icon: <BuildCircleRounded fontSize="small" sx={{ color: "#4285E8" }} />,
  },
  5: {
    value: "five_maintenance",
    title: "Fifth Maintenace Request Completed",
    description: "Completed your fifth maintenance request",
    icon: <HandymanRounded fontSize="small" sx={{ color: "#4285E8" }} />,
  },
  10: {
    value: "ten_maintenance",
    title: "Tenth Maintenace Request Completed",
    description: "Completed your tenth maintenance request",
    icon: <EngineeringRounded fontSize="small" sx={{ color: "#4285E8" }} />,
  },
  25: {
    value: "twenty_five_maintenance",
    title: "Twenty fifth Maintenace Request Completed",
    description: "Completed your twenty-fifth maintenance request",
    icon: <MilitaryTechRounded fontSize="small" sx={{ color: "#4285E8" }} />,
  },
};
