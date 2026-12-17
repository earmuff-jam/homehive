import { getFormattedEmailMsg } from "features/Rent/utils/getFormattedEmailMsg";
import { FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";

export const getSendEmailNotification = ({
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
          `Valid email params: To: ${to}, Subject: ${subject}, Text: ${getFormattedEmailMsg(body)}, HTML: ${html} emailList: ${[to, ...ccEmailIds, ...bccEmailIds]}`,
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
          text: getFormattedEmailMsg(body),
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
