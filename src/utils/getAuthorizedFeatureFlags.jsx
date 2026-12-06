export function getAuthorizedFeatureFlags() {
  const devEnvFeatureFlag = import.meta.env.VITE_ENABLE_DEV_ENV;
  const analyticsFeatureFlag = import.meta.env.VITE_ENABLE_ANALYTICS;
  const invoicerFeatureFlag = import.meta.env.VITE_ENABLE_INVOICER;
  const esignFeatureFlag = import.meta.env.VITE_ENABLE_ESIGN;
  const emailServiceFeatureFlag = import.meta.env.VITE_ENABLE_EMAIL_FEATURE;
  const cloudServiceFeatureFlag = import.meta.env.VITE_ENABLE_CLOUD_SERVICE;

  return new Map([
    ["devEnv", devEnvFeatureFlag === "true"],
    ["analytics", analyticsFeatureFlag === "true"],
    ["invoicer", invoicerFeatureFlag === "true"],
    ["esign", esignFeatureFlag === "true"],
    ["sendEmail", emailServiceFeatureFlag === "true"],
    ["cloudService", cloudServiceFeatureFlag === "true"],
  ]);
}
