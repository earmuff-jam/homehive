import { FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";

export const PaidRentStatusEnumValue = "paid";
export const RentIntentStatusEnumValue = "intent";
export const ManualRentStatusEnumValue = "manual";
export const CompleteRentStatusEnumValue = "complete";

export const StripeRentPaymentEnumValue = "stripe";
export const CashAppRentPaymentEnumValue = "cash_app";

export const CreateInvoiceEnumValue = "CreateInvoice";
export const PaymentReminderEnumValue = "PaymentReminder";
export const OneTimePaymentRequest = "OneTimePaymentRequest";
export const SendDefaultInvoiceEnumValue = "SendDefaultInvoice";
export const RenewLeaseNoticeEnumValue = "RenewLeaseNoticeEnumValue";

export const AddNotificationEnumType = "AddNotification";
export const RemoveNotificationEnumType = "RemoveNotification";
export const AddTenantNotificationEnumValue = "Notice of Addition";
export const RemoveTenantNotificationEnumValue = "Notice of Removal";
export const AddRentPaymentNotificationEnumValue = "Notice of Rent Payment";
export const UpdateRentPaymentNotificationEnumValue =
  "Notice of Updated Rent Payment";
export const AddMaintenanceRecordEnumValue = "Notice of Maintenance Request";
export const UpdateMaintenanceRecordEnumValue =
  "Notice of Update to Maintenance Request";

// EmailNotificationDisclaimer ...
export const EmailNotificationDisclaimer =
  "You are being notified either since you are the property owner, tenant or anyone tasked with such responsibility.";

// NoActionToPerformEnumValue ...
const NoActionToPerformEnumValue =
  "<b>There is no action for you to take at this time. If this seems unfamiliar or suspicious please reach out to your administrator.</b>";

// updateTooltipTitle ...
// defines a function that updates tooltip title
export const updateTooltipTitle = (values = []) => {
  if (values.length > 0) {
    return `Missing fields - ${values.join(", ")}`;
  }
  return `No missing fields in html body`;
};

// stripHTMLForEmailMessages ...
// defines a fuction that returns email messages that are stripped from its html contents
export const stripHTMLForEmailMessages = (htmlDocument) => {
  const div = document.createElement("div");
  div.innerHTML = htmlDocument;
  return div.textContent || div.innerText || "";
};

// appendDisclaimer ...
// defines a function that is used to append disclaimer to the parent string
export const appendDisclaimer = (parent, senderEmail) => {
  if (typeof parent !== "string") {
    console.debug("Invalid parameter passed, Skipping appendDisclaimer...");
    return parent;
  }
  return parent.concat(`

This email was sent as a result of an action performed by ${senderEmail}. 

Please do not reply to this email as this is an auto generated email.

`);
};

// formatCurrency ...
// defines a function that formats a currency to a string value
export const formatCurrency = (amt = 0) => {
  return amt.toFixed(2);
};

// getOccupancyRate ...
// defines a function that returns the occupancy rate for each home
export const getOccupancyRate = (property, tenants, isAnyTenantSoR) => {
  if (isAnyTenantSoR) {
    const totalUnits = parseInt(property?.units || 0);
    const occupiedUnits = tenants.length;
    return totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0;
  } else {
    // if !SoR, all tenants count as 1 household member. hence 100% occupancy rate
    return tenants?.length > 0 ? 100 : 0;
  }
};

// formatAndSendNotification ...
// defines a function that sends email notification to array of users based on params
export const formatAndSendNotification = ({
  to,
  subject = "",
  body = "",
  html = "",
  ccEmailIds = [],
  bccEmailIds = [],
  sendEmail,
}) => {
  const isDevEnv = getIsSelectedFeatureEnabled(
    FEATURE_FLAG_CONSTANTS.DevelopmentEnv,
  );

  const isEmailEnabled = getIsSelectedFeatureEnabled(
    FEATURE_FLAG_CONSTANTS.EmailService,
  );

  if (isEmailEnabled) {
    switch (isDevEnv) {
      // dev workflow
      case true:
        console.debug(
          `Sending email. Email enabled: ${isEmailEnabled}, Env dev: ${isDevEnv}`,
        );
        console.debug(
          `Valid email params: To: ${to}, Subject: ${subject}, Text: ${stripHTMLForEmailMessages(body)}, HTML: ${html} emailList: ${[to, ...ccEmailIds, ...bccEmailIds]}`,
        );
        break;

      // prod / test workflow
      case false:
        console.debug(
          `Sending email. Email enabled: ${isEmailEnabled}, Env dev: ${isDevEnv}`,
        );
        sendEmail({
          to: to,
          subject: subject,
          text: stripHTMLForEmailMessages(body),
          html: html,
          ccEmailIds,
          bccEmailIds,
        });
        break;

      default:
        console.debug(
          `Unable to send email. Email enabled: ${isEmailEnabled}, Env dev: ${isDevEnv}`,
        );
        break;
    }
  }
};

// emailMessageBuilder ...
// defines a function that appends email message with extra disclaimer
export const emailMessageBuilder = (msgType, propertyName) => {
  switch (msgType) {
    case AddNotificationEnumType:
      return `
Hello there, 
  This notification is to alert you that you have been added to the property listed as ${propertyName}.

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
  `;
    case RemoveNotificationEnumType:
      return `
Hello there,
  This notification is to alert you that you have been removed from the role of tenant from the property listed as ${propertyName}. 

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;
    case AddRentPaymentNotificationEnumValue:
      return `
Hello there,
  This notification is to alert you that rental payment has been made manually for the property listed as ${propertyName}.

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;
    case AddMaintenanceRecordEnumValue:
      return `
Hello there,
  This notification is to alert you that a maintenance request has been made or updated for the property listed as ${propertyName}.

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;

    default:
      return `
Hello there,
  This notification is to alert you that changes have been made to an assigned property listed as ${propertyName}. 

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;
  }
};
