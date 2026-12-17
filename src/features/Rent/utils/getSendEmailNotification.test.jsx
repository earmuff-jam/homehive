import { getSendEmailNotification } from "./getSendEmailNotification";
import { getFormattedEmailMsg } from "features/Rent/utils/getFormattedEmailMsg";
import { FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("features/Rent/utils/getFormattedEmailMsg", () => ({
  getFormattedEmailMsg: vi.fn(),
}));

vi.mock("src/utils/getIsSelectedFeatureEnabled", () => ({
  getIsSelectedFeatureEnabled: vi.fn(),
}));

describe("getSendEmailNotification", () => {
  const sendEmail = vi.fn();
  const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});

  const defaultParams = {
    to: "test@example.com",
    subject: "Test Subject",
    body: "<p>Test email body</p>",
    html: "<p>Test HTML</p>",
    ccEmailIds: ["cc@example.com"],
    bccEmailIds: ["bcc@example.com"],
    sendEmail,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    getFormattedEmailMsg.mockReturnValue("Test email body");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should log email details without sending when development environment is enabled", () => {
    getIsSelectedFeatureEnabled.mockImplementation((feature) => {
      if (feature === FEATURE_FLAG_CONSTANTS.EmailService) return true;
      if (feature === FEATURE_FLAG_CONSTANTS.DevelopmentEnv) return true;
    });

    getSendEmailNotification(defaultParams);

    expect(debugSpy).toHaveBeenCalledTimes(2);
    expect(sendEmail).not.toHaveBeenCalled();
    expect(getFormattedEmailMsg).toHaveBeenCalledWith(defaultParams.body);
  });

  it("should send email when email service is enabled and development environment is disabled", () => {
    getIsSelectedFeatureEnabled.mockImplementation((feature) => {
      if (feature === FEATURE_FLAG_CONSTANTS.EmailService) return true;
      if (feature === FEATURE_FLAG_CONSTANTS.DevelopmentEnv) return false;
    });

    getSendEmailNotification(defaultParams);

    expect(sendEmail).toHaveBeenCalledWith({
      to: defaultParams.to,
      subject: defaultParams.subject,
      text: "Test email body",
      html: defaultParams.html,
      ccEmailIds: defaultParams.ccEmailIds,
      bccEmailIds: defaultParams.bccEmailIds,
    });
  });

  it("should not send email when email service is disabled", () => {
    getIsSelectedFeatureEnabled.mockReturnValue(false);

    getSendEmailNotification(defaultParams);

    expect(sendEmail).not.toHaveBeenCalled();
    expect(debugSpy).not.toHaveBeenCalled();
  });

  it("should log a message when development environment flag is undefined", () => {
    getIsSelectedFeatureEnabled.mockImplementation((feature) => {
      if (feature === FEATURE_FLAG_CONSTANTS.EmailService) return true;
      return undefined;
    });

    getSendEmailNotification(defaultParams);

    expect(sendEmail).not.toHaveBeenCalled();
    expect(debugSpy).toHaveBeenCalledWith(
      "Unable to send email. Email enabled: true, Env dev: undefined",
    );
  });

  it("should use default values for optional parameters", () => {
    getIsSelectedFeatureEnabled.mockImplementation((feature) => {
      if (feature === FEATURE_FLAG_CONSTANTS.EmailService) return true;
      if (feature === FEATURE_FLAG_CONSTANTS.DevelopmentEnv) return false;
    });

    getSendEmailNotification({
      to: "test@example.com",
      sendEmail,
    });

    expect(sendEmail).toHaveBeenCalledWith({
      to: "test@example.com",
      subject: "",
      text: "Test email body",
      html: "",
      ccEmailIds: [],
      bccEmailIds: [],
    });
  });
});
