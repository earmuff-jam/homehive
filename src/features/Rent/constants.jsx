import React from "react";

import {
  AccountBalanceRounded,
  ApartmentRounded,
  AssignmentLateRounded,
  BuildCircleRounded,
  BusinessRounded,
  CastleRounded,
  CircleNotificationsRounded,
  Diversity3Rounded,
  EngineeringRounded,
  GroupsRounded,
  HandymanRounded,
  HomeWorkRounded,
  LocationCityRounded,
  LoopRounded,
  MilitaryTechRounded,
  MonetizationOnRounded,
  PeopleAltRounded,
  PersonAddAlt1Rounded,
  ReceiptRounded,
  SavingsRounded,
  WorkspacePremiumRounded,
} from "@mui/icons-material";

export const FILE_MAX_SIZE_MB = 5;
export const CASH_APP_BASE_URL = "https://cash.app/";

export const ADD_RENT = "Add rent record";
export const ADD_PROPERTY = "Add property record";
export const ADD_MAINTENANCE = "Add maintenance record";

export const FILE_UPLOAD_STATUS = {
  Waiting: "waiting",
  Uploading: "uploading",
  Uploaded: "uploaded",
  Failed: "failed",
};

export const CASH_APP_PAYMENT_VALUE = "cash_app";
export const STRIPE_PAYMENT_VALUE = "card_payment";

export const PAYMENT_TYPE_LABELS = {
  [CASH_APP_PAYMENT_VALUE]: "Cash App",
  [STRIPE_PAYMENT_VALUE]: "Card Payment",
};

export const EMAIL_TEMPLATES = {
  invoice: {
    id: "invoice",
    label: "Invoice Template",
    icon: <ReceiptRounded fontSize="small" />,
    caption: "Customize professional rent invoices",
    subject: "Monthly Rent Invoice - {{propertyAddress}}",
    body: "Please view your invoice details below",
    fieldsToUse: [
      "currentDate",
      "tenantName",
      "propertyAddress",
      "month",
      "year",
      "amount",
      "dueDate",
      "ownerName",
    ],
    html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <p>{{currentDate}}</p>

  <p>
    To<br />
    <strong>{{tenantName}}</strong><br />
    {{propertyAddress}}
  </p>

  <p>Dear {{tenantName}},</p>

  <p>Please find attached your rent invoice for <strong>{{month}} {{year}}</strong>.</p>

  <p>
    <strong>Property:</strong> {{propertyAddress}}<br />
    <strong>Amount Due:</strong> $ {{amount}}<br />
    <strong>Due Date:</strong> {{dueDate}}
  </p>

  <p>
    Best regards,<br />
    <strong>{{ownerName}}</strong><br />
    {{propertyAddress}}
  </p>
</div>
    `,
  },
  reminder: {
    id: "reminder",
    label: "Rent Late Payment Reminder Template",
    icon: <AssignmentLateRounded fontSize="small" />,
    caption: "Customize friendly reminders for overdue rent payments",
    subject: "Rent Late Payment Reminder - {{propertyAddress}}",
    body: "Please view your late payment reminder",
    fieldsToUse: [
      "currentDate",
      "tenantName",
      "propertyAddress",
      "month",
      "year",
      "amount",
      "dueDate",
      "ownerName",
    ],
    html: `
<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <p>{{currentDate}}</p>

  <p>
    To<br />
    <strong>{{tenantName}}</strong><br />
    <strong>{{propertyAddress}}</strong>
  </p>

  <p>Dear <strong>{{tenantName}}</strong>,</p>

  <p>
    This is a friendly reminder that your rent payment of 
    <strong>$ {{amount}}</strong> was due on <strong>{{dueDate}}</strong>.
  </p>

  <p><strong>Property:</strong> {{propertyAddress}}</p>

  <p>
    Please submit your payment on time to avoid any late fees.
  </p>

  <p>
    Best regards,<br />
    <strong>{{ownerName}}</strong><br />
    {{propertyAddress}}
  </p>
</div>
`,
  },
  rent: {
    id: "rent",
    label: "Rent Regular Payment Reminder Template",
    icon: <CircleNotificationsRounded fontSize="small" />,
    caption: "Customize payment reminder form",
    subject: "Rent Payment Reminder - {{propertyAddress}}",
    body: "Please view your regular rent payment reminder",
    fieldsToUse: [
      "currentDate",
      "tenantName",
      "propertyAddress",
      "month",
      "year",
      "amount",
      "dueDate",
      "ownerName",
    ],
    html: `
<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <p>{{currentDate}}</p>

  <p>
    To<br />
    <strong>{{tenantName}}</strong><br />
    <strong>{{propertyAddress}}</strong>
  </p>

  <p>Dear <strong>{{tenantName}}</strong>,</p>

  <p>
    This is a friendly reminder that your rent payment of 
    <strong>$ {{amount}}</strong> is due on <strong>{{dueDate}}</strong>.
  </p>

  <p><strong>Property:</strong> {{propertyAddress}}</p>

  <p>
    Please submit your payment on time to avoid any late fees.
  </p>

  <p>
    Best regards,<br />
    <strong>{{ownerName}}</strong><br />
    {{propertyAddress}}
  </p>
</div>
`,
  },
  noticeOfLeaseRenewal: {
    id: "noticeOfLeaseRenewal",
    label: "Notice of Lease Renewal Template",
    icon: <LoopRounded fontSize="small" />,
    caption: "Customize automatic lease renewal and expiration notices",
    subject: "Notice of Lease Expiration and Renewal - {{propertyAddress}}",
    body: "Please view your notice of renewal",
    fieldsToUse: [
      "currentDate",
      "tenantName",
      "propertyAddress",
      "month",
      "year",
      "amount",
      "dueDate",
      "ownerName",
      "ownerPhone",
      "ownerEmail",
      "leaseEndDate",
      "rentIncrement",
      "oneYearRentChange",
      "responseDeadline",
    ],
    html: `
<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
  <p>{{currentDate}}</p>

  <p style="font-weight: bold;">
    To<br />
    {{tenantName}}<br />
    {{propertyAddress}}
  </p>

  <strong><p> Subject - Notice of lease expiration and renewal </p></strong>

  <p>Dear {{tenantName}},</p>

  <p>
    This letter is being sent to inform you that your current lease at 
    <strong>{{propertyAddress}}</strong> is, as you may be aware, set to expire on 
    <strong>{{leaseEndDate}}</strong>.
  </p>

  <p>Please review the following renewal options, as stipulated in your existing lease agreement:</p>

  <p>
  We have greatly appreciated having you as a tenant, and we would like to extend the opportunity
for you to continue your tenancy at our property. In accordance with the terms of your current
lease agreement, we are providing you with this notice 60 days in advance to discuss the renewal
options.
</p>

  <p>
    <strong>• SEMI ANNUAL LEASE RENEWAL:</strong><br />
    If you choose to switch to a semi-annual lease, please be advised that the monthly rent will increase by 
    {{rentIncrement}} US Dollars. This option provides flexibility but comes with a higher monthly cost.
  </p>

  <p style="font-weight: bold;">
    • ONE YEAR LEASE RENEWAL:<br />
    Opting for a one-year lease renewal will result in the following change:
    {{oneYearRentChange}}. This fixed-term option offers stability and predictability for the upcoming year.
  </p>

  <p>
    Please carefully consider the above-mentioned terms and inform us of your decision by 
    <strong>{{responseDeadline}}</strong>. You can contact us at <strong>{{ownerPhone}}</strong> or via email at 
    <strong>{{ownerEmail}}</strong> for any further queries.
  </p>

  <p style="font-weight: bold;">
    Please be advised that all other terms of your original rental agreement remain in effect.<br />
    We value your tenancy and look forward to continuing our positive landlord-tenant relationship.
  </p>

  <p>
    Regards,<br />
    <strong>{{ownerName}}</strong><br />
    <strong>{{propertyAddress}}</strong><br />
  </p>
</div>
`,
  },
};

export const PAYMENT_TYPE = {
  Stripe: {
    id: 1,
    method: "stripe",
    value: STRIPE_PAYMENT_VALUE,
    label: "Card Payment",
    buttonLabel: "Pay with Card",
  },
  CashApp: {
    id: 2,
    value: CASH_APP_PAYMENT_VALUE,
    method: CASH_APP_PAYMENT_VALUE,
    label: "Cash App",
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
    AddNotice: "User Add Notice",
    UpdateNotice: "User Update Notice",
    RemoveNotice: "User Remove Notice",
  },
  Payment: {
    AddNotice: "Payment Add Notice",
    UpdateNotice: "Payment Update Notice",
  },
  Maintenance: {
    AddNotice: "Maintenance Add Notice",
    UpdateNotice: "Maintenance Update Notice",
  },
};

export const STRIPE_ACCOUNT_TYPE = {
  Owner: "Owner",
};

export const STRIPE_STATUS_TYPE = {
  SUCCESS: {
    type: "success",
    label: "Success",
    msg: "Stripe Account is connected and ready",
  },
  FAILURE: {
    type: "error",
    label: "Failed",
    msg: "Stripe account setup is incomplete.",
  },
};

export const MODES_OF_TRANSPORT = {
  walking: 5,
  biking: 15,
  cityDriving: 40,
};

export const ASSOCIATE_TENANT_LEASE_OPTIONS = [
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
