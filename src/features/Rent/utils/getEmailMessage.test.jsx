import { getEmailMessage } from "./getEmailMessage";
import { EMAIL_SERVICE_NOTIFICATION_TYPE } from "features/Rent/constants";
import { describe, expect, it } from "vitest";

describe("getEmailMessage", () => {
  const propertyName = "Test Property";

  it.each([
    {
      type: EMAIL_SERVICE_NOTIFICATION_TYPE.User.AddNotice,
      expectedMessage: "you have been added to the property",
    },
    {
      type: EMAIL_SERVICE_NOTIFICATION_TYPE.User.RemoveNotice,
      expectedMessage: "you have been removed from the role of tenant",
    },
    {
      type: EMAIL_SERVICE_NOTIFICATION_TYPE.Payment.AddNotice,
      expectedMessage: "rental payment has been made manually",
    },
    {
      type: EMAIL_SERVICE_NOTIFICATION_TYPE.Maintenance.AddNotice,
      expectedMessage: "a maintenance request has been made",
    },
    {
      type: EMAIL_SERVICE_NOTIFICATION_TYPE.Maintenance.UpdateNotice,
      expectedMessage: "a maintenance request has been updated",
    },
  ])(
    "should return the correct message for notification type $type",
    ({ type, expectedMessage }) => {
      const result = getEmailMessage(type, propertyName);

      expect(result).toContain(expectedMessage);
      expect(result).toContain(propertyName);
      expect(result).toContain("Earmuffjam LLC");
      expect(result).toContain(
        "You are being notified either since you are the property owner, tenant or anyone tasked with such responsibility.",
      );
      expect(result).toContain(
        "There is no action for you to take at this time.",
      );
    },
  );

  it("should return the default message for an unknown notification type", () => {
    const result = getEmailMessage("UNKNOWN_TYPE", propertyName);

    expect(result).toContain("changes have been made to an assigned property");
    expect(result).toContain(propertyName);
    expect(result).toContain("Earmuffjam LLC");
  });
});
