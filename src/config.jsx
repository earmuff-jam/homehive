import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import {
  FIREBASE_ANALYTICS_CONFIG,
  FIREBASE_AUTHENTICATOR_CONFIG,
} from "src/constants";
import { getIsFirebaseConfigOptionsValid } from "src/utils/getIsFirebaseConfigOptionsValid";

// analyticsConfig ...
const analyticsConfig =
  getApps().find((app) => app.name === "[DEFAULT]") ||
  initializeApp(FIREBASE_ANALYTICS_CONFIG);

// analyticsFirestore ...
export const analyticsFirestore = getFirestore(analyticsConfig);

// authenticatorConfig ...
export const authenticatorConfig =
  getApps().find((app) => app.name === "AUTHENTICATOR") ||
  initializeApp(FIREBASE_AUTHENTICATOR_CONFIG, "AUTHENTICATOR");

// authenticatorApp ...
export const authenticatorApp = getIsFirebaseConfigOptionsValid(
  authenticatorConfig,
)
  ? getAuth(authenticatorConfig)
  : null;

// authenticatorFirestore ...
export const authenticatorFirestore = getFirestore(authenticatorConfig);

// cloud storage for images ...
export const firebaseCloudStorage = getStorage(authenticatorConfig);
