import { getAppendDisclaimer } from "features/Rent/utils/getAppendDisclaimer";

export const getProcessedEmailTemplate = (
  template,
  variables,
  userEmail = "",
) => {
  if (typeof template !== "string") {
    console.debug("Template must be a string. Received:", template);
    return "";
  }

  let processedTemplate = template;

  Object.entries(variables).forEach(([key, value]) => {
    const regex = new RegExp(`{{${key}}}`, "g");
    processedTemplate = processedTemplate.replace(regex, value || "");
  });

  userEmail && getAppendDisclaimer(processedTemplate, userEmail);
  return processedTemplate;
};
