import { EMAIL_SERVICE_NOTIFICATION_TYPE } from "features/Rent/constants";

const EmailNotificationDisclaimer =
  "You are being notified either since you are the property owner, tenant or anyone tasked with such responsibility.";

const NoActionToPerformEnumValue =
  "<b>There is no action for you to take at this time. If this seems unfamiliar or suspicious please reach out to your administrator.</b>";

export const getEmailMessage = (msgType, propertyName) => {
  switch (msgType) {
    case EMAIL_SERVICE_NOTIFICATION_TYPE.User.AddNotice:
      return `
Hello there, 
  This notification is to alert you that you have been added to the property listed as ${propertyName}.

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
  `;
    case EMAIL_SERVICE_NOTIFICATION_TYPE.User.RemoveNotice:
      return `
Hello there,
  This notification is to alert you that you have been removed from the role of tenant from the property listed as ${propertyName}. 

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;
    case EMAIL_SERVICE_NOTIFICATION_TYPE.Payment.AddNotice:
      return `
Hello there,
  This notification is to alert you that rental payment has been made manually for the property listed as ${propertyName}.

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;
    case EMAIL_SERVICE_NOTIFICATION_TYPE.Maintenance.AddNotice:
      return `
Hello there,
  This notification is to alert you that a maintenance request has been made for the property listed as ${propertyName}.

  ${EmailNotificationDisclaimer}
  ${NoActionToPerformEnumValue}

With Regards,
Earmuffjam LLC
`;
    case EMAIL_SERVICE_NOTIFICATION_TYPE.Maintenance.UpdateNotice:
      return `
Hello there,
  This notification is to alert you that a maintenance request has been updated for the property listed as ${propertyName}.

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
