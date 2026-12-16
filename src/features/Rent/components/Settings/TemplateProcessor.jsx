import dayjs from "dayjs";

import { QUICK_ACTIONS_MENU_OPTIONS } from "features/Rent/constants";
import { getFormattedEmailMsg } from "features/Rent/utils/getFormattedEmailMsg";
import { getProcessedEmailTemplate } from "features/Rent/utils/getProcessedEmailTemplate";
import { EditInvoiceRouteUri, FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export const handleQuickConnectAction = (
  action,
  property,
  totalRentAmount,
  monthlyRentalDueDate,
  primaryTenant,
  propertyOwner,
  templates,
  redirectTo,
  sendEmail,
  setOnetimeCharge,
) => {
  const today = dayjs();
  const user = getLoggedInUser();

  const unit = primaryTenant?.term.endsWith("y") ? "year" : "month";
  const leaseEndDate = dayjs(primaryTenant?.startDate)
    .add(parseInt(primaryTenant?.term), unit)
    .format("MM-DD-YYYY");

  const templateVariables = {
    leaseEndDate: leaseEndDate,
    rentIncrement: Number(property?.rentIncrement) || 0,
    oneYearRentChange:
      Number(property?.rent || 0) + Number(property?.rentIncrement || 0),
    responseDeadline: today.add(1, "M").format("MM-DD-YYYY"), // add 30 days for response deadline
    ownerPhone: propertyOwner?.phone,
    ownerEmail: propertyOwner?.email,
    currentDate: today.format("MMMM DD, YYYY"),
    tenantName: primaryTenant?.name || "Rentee",
    propertyAddress: `${property.address}, ${property.city}, ${property.state} ${property.zipcode}`,
    amount: totalRentAmount,
    dueDate: monthlyRentalDueDate,
    month: today.format("MMMM"),
    year: today.get("year"),
    ownerName: propertyOwner?.googleDisplayName,
    companyName: propertyOwner?.companyName || "",
    contactInfo: propertyOwner?.email || "",
  };

  switch (action) {
    case QUICK_ACTIONS_MENU_OPTIONS.CreateInvoice: {
      redirectTo(EditInvoiceRouteUri);
      break;
    }

    case QUICK_ACTIONS_MENU_OPTIONS.OnetimePayment: {
      setOnetimeCharge(true);
      break;
    }

    case QUICK_ACTIONS_MENU_OPTIONS.SendDefaultInvoice: {
      const invoiceSubject = getProcessedEmailTemplate(
        templates.invoice.subject,
        templateVariables,
      );
      const invoiceBody = getProcessedEmailTemplate(
        templates.invoice.body,
        templateVariables,
      );
      const invoiceHtml = getProcessedEmailTemplate(
        templates.invoice.html,
        templateVariables,
        user?.email,
      );

      formatEmail(
        {
          to: primaryTenant.email,
          subject: invoiceSubject,
          body: invoiceBody,
          html: invoiceHtml,
        },
        sendEmail,
      );
      break;
    }

    case QUICK_ACTIONS_MENU_OPTIONS.PaymentReminder: {
      const reminderSubject = getProcessedEmailTemplate(
        templates.reminder.subject,
        templateVariables,
      );
      const reminderBody = getProcessedEmailTemplate(
        templates.reminder.body,
        templateVariables,
      );
      const invoiceHtml = getProcessedEmailTemplate(
        templates.reminder.html,
        templateVariables,
        user?.email,
      );

      formatEmail(
        {
          to: primaryTenant.email,
          subject: reminderSubject,
          body: reminderBody,
          html: invoiceHtml,
        },
        sendEmail,
      );
      break;
    }

    case QUICK_ACTIONS_MENU_OPTIONS.RenewLease: {
      const reminderSubject = getProcessedEmailTemplate(
        templates.noticeOfLeaseRenewal.subject,
        templateVariables,
      );
      const reminderBody = getProcessedEmailTemplate(
        templates.noticeOfLeaseRenewal.body,
        templateVariables,
      );
      const reminderHtml = getProcessedEmailTemplate(
        templates.noticeOfLeaseRenewal.html,
        templateVariables,
        user?.email,
      );

      formatEmail(
        {
          to: primaryTenant.email,
          subject: reminderSubject,
          body: reminderBody,
          html: reminderHtml,
        },
        sendEmail,
      );
      break;
    }
  }
};

// formatEmail ...
const formatEmail = ({ to, subject, body, html }, sendEmail) => {
  const isEmailEnabled = getIsSelectedFeatureEnabled(
    FEATURE_FLAG_CONSTANTS.EmailService,
  );

  if (isEmailEnabled) {
    sendEmail({
      to: to,
      subject: subject,
      text: getFormattedEmailMsg(body),
      html: html,
    });
  } else {
    // user option if email flag is off
    const plainTextBody = getFormattedEmailMsg(body);
    const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(plainTextBody)}`;

    window.open(mailtoLink);
  }
};
