export const HomeRouteUri = "/";
export const NotesRouteUri = "/notes";
export const FaqRoutePath = "/faq";

// Default Rent App Routes
export const MainRentAppRouteUri = "/rent";
export const PropertiesRoutePath = "properties";
export const PropertiesRouteUri = "/rent/properties";
export const RentalRoutePath = "rental";
export const RentalRouteUri = "/rent/rental";
export const PropertiesReportingPath = "reporting";
export const PropertiesReportingRouteUri = "/rent/reporting";
export const SettingsRoutePath = "settings";
export const SettingsRouteUri = "/rent/settings";
export const PropertyRoutePath = "property/:id";
export const PropertyRouteUri = "/rent/property/:id";
export const RentAppFaqRouteUri = "/rent/faq";

// Default Invoice App Routes
export const MainInvoiceAppRouteUri = "/invoice";
export const InvoiceDashboardRoutePath = "dashboard";
export const InvoiceDashboardRouteUri = "/invoice/dashboard";
export const ViewInvoiceRoutePath = "view";
export const ViewInvoiceRouteUri = "/invoice/view";
export const EditInvoiceRoutePath = "edit";
export const EditInvoiceRouteUri = "/invoice/edit";
export const SenderInforamtionRoutePath = "sender";
export const SenderInforamtionRouteUri = "/invoice/sender";
export const ReceiverInforamtionRoutePath = "receiver";
export const ReceiverInforamtionRouteUri = "/invoice/receiver";
export const InvoiceAppFaqRouteUri = "/invoice/faq";

// Default Esign app Routes
export const MainEsignAppRouteUri = "/esign";
export const ViewEsignRoutePath = "documents";
export const ViewEsignRouteUri = "/esign/documents";
export const EsignAppFaqRouteUri = "/esign/faq";

export const Role = {
  User: "USER",
  Admin: "ADMIN",
  Owner: "OWNER",
  Tenant: "TENANT",
};

export const FEATURE_FLAG_CONSTANTS = {
  Invoicer: "invoicer",
  Esign: "esign",
  DevelopmentEnv: "devEnv",
  Analytics: "analytics",
  EmailService: "emailService",
  CloudService: "cloudService",
};

export const FIREBASE_ANALYTICS_CONFIG = {
  apiKey: import.meta.env.VITE_ANALYTICS_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_ANALYTICS_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_ANALYTICS_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_ANALYTICS_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env
    .VITE_ANALYTICS_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_ANALYTICS_FIREBASE_APPID,
  measurementId: import.meta.env.VITE_ANALYTICS_FIREBASE_MEASUREMENTID,
};

export const FIREBASE_AUTHENTICATOR_CONFIG = {
  apiKey: import.meta.env.VITE_AUTH_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_AUTH_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_AUTH_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_AUTH_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_AUTH_FIREBASE_APPID,
  measurementId: import.meta.env.VITE_AUTH_FIREBASE_MEASUREMENTID,
};
