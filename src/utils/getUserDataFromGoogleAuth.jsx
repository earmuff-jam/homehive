import dayjs from "dayjs";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { authenticatorApp } from "src/config";

export const getUserDataFromGoogleAuth = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(authenticatorApp, provider);
  const user = result.user;
  const userDetails = {
    uid: user.uid,
    email: user.email,
    googlePhotoURL: user.photoURL,
    googleDisplayName: user.displayName,
    provider: user.providerData[0]?.providerId,
    googleAccountLinkedAt: dayjs().toISOString(),
    googleLastLoginAt: dayjs().toISOString(),
    createdOn: dayjs(Number(user.metadata.createdAt)).toISOString(),
    createdBy: user.uid,
  };

  return userDetails;
};
