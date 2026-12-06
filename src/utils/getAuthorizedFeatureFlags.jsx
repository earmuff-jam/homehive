import { FEATURE_FLAG_CONSTANTS } from "src/constants";

export function getAuthorizedFeatureFlags() {
  const devEnvFeatureFlag = import.meta.env.VITE_ENABLE_DEV_ENV;
  const analyticsFeatureFlag = import.meta.env.VITE_ENABLE_ANALYTICS;
  const invoicerFeatureFlag = import.meta.env.VITE_ENABLE_INVOICER;
  const esignFeatureFlag = import.meta.env.VITE_ENABLE_ESIGN;
  const emailServiceFeatureFlag = import.meta.env.VITE_ENABLE_EMAIL_FEATURE;
  const cloudServiceFeatureFlag = import.meta.env.VITE_ENABLE_CLOUD_SERVICE;

  return new Map([
    [FEATURE_FLAG_CONSTANTS.DevelopmentEnv, devEnvFeatureFlag === "true"],
    [FEATURE_FLAG_CONSTANTS.Analytics, analyticsFeatureFlag === "true"],
    [FEATURE_FLAG_CONSTANTS.Invoicer, invoicerFeatureFlag === "true"],
    [FEATURE_FLAG_CONSTANTS.Esign, esignFeatureFlag === "true"],
    [FEATURE_FLAG_CONSTANTS.EmailService, emailServiceFeatureFlag === "true"],
    [FEATURE_FLAG_CONSTANTS.CloudService, cloudServiceFeatureFlag === "true"],
  ]);
}
