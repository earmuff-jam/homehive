import secureLocalStorage from "react-secure-storage";

import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { externalIntegrationsApi } from "features/Api/externalIntegrationsApi";
import { getAuth, signOut } from "firebase/auth";
import {
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { authenticatorConfig, authenticatorFirestore as db } from "src/config";
import { Role } from "src/constants";
import { getUserDataFromGoogleAuth } from "src/utils/getUserDataFromGoogleAuth";

// FirebaseUserApiTagTypes ...
const FirebaseUserApiTagTypes = {
  User: "user",
  Badges: "badges",
};

export const firebaseUserApi = createApi({
  reducerPath: "firebaseUserApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: Object.values(FirebaseUserApiTagTypes),

  endpoints: (builder) => ({
    // getUserDataById ...
    // defines a function that fetches user data where user id matches the passed in user id from users db
    getUserDataById: builder.query({
      async queryFn(uid) {
        try {
          const docRef = doc(db, "users", uid);
          const docSnap = await getDoc(docRef);
          if (!docSnap.exists())
            return { error: { message: "User not found" } };
          return { data: docSnap.data() };
        } catch (error) {
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      providesTags: [FirebaseUserApiTagTypes.User],
    }),
    // getUserByEmailAddress ...
    // defines a function that fetches user data by email address
    getUserByEmailAddress: builder.query({
      async queryFn(emailAddress) {
        try {
          const q = query(
            collection(db, "users"),
            where("email", "==", emailAddress),
          );

          const querySnapshot = await getDocs(q);

          if (querySnapshot.empty) {
            return { data: null };
          }
          const userDoc = querySnapshot.docs[0];
          const userData = { id: userDoc.id, ...userDoc.data() };

          return { data: userData };
        } catch (error) {
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      providesTags: [FirebaseUserApiTagTypes.User],
    }),
    // authenticate ...
    // defines a function that creates user in users db
    authenticate: builder.mutation({
      async queryFn(isEsign = false, { dispatch }) {
        try {
          const userDetails = await getUserDataFromGoogleAuth();
          const userRef = doc(db, "users", userDetails?.uid);
          await setDoc(userRef, { ...userDetails }, { merge: true });
          // refetch to get accurate roles
          const refetchUserDataSnapshot = await getDoc(userRef);
          const refetchUserData = refetchUserDataSnapshot.data();

          // no roles === new user
          const isNewUser = !Object.values(Role).includes(
            refetchUserData?.role,
          );

          if (isNewUser) {
            // check if is rentee; rentees get invitation for new user
            const inviteRef = doc(db, "invites", userDetails?.email);
            const inviteSnapshot = await getDoc(inviteRef);

            if (inviteSnapshot.exists()) {
              const invite = inviteSnapshot.data();
              // Create user from invite
              await setDoc(userRef, {
                uid: userDetails?.uid,
                email: userDetails.email,
                googleDisplayName: userDetails.displayName ?? null,
                googlePhotoURL: userDetails.photoURL ?? null,
                role: invite.role,
              });

              // remove invite doc if user is created
              await deleteDoc(inviteRef);
              return;
            }

            // if isNewUser && !invitation then setup stripe
            await dispatch(
              externalIntegrationsApi.endpoints.createStripeAccount.initiate(
                userDetails?.email,
              ),
            ).unwrap();
          }

          const userWithRole = {
            uid: refetchUserData?.uid,
            role: refetchUserData?.role,
            email: refetchUserData?.email,
          };

          secureLocalStorage.setItem("user", userWithRole);
          return { data: userWithRole, isEsign };
        } catch (error) {
          console.debug(
            "unable to authenticate user. details: ",
            error?.message,
          );
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      invalidatesTags: [FirebaseUserApiTagTypes.User],
    }),
    // updateUserByUid ...
    // defines a function that updates user in users db
    updateUserByUid: builder.mutation({
      async queryFn({ uid, newData }) {
        try {
          const userRef = doc(db, "users", uid);
          const payload = Array.isArray(newData?.badges)
            ? { ...newData, badges: arrayUnion(...newData.badges) }
            : newData;
          await setDoc(userRef, payload, { merge: true });
          return { data: newData };
        } catch (error) {
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      invalidatesTags: [
        FirebaseUserApiTagTypes.User,
        FirebaseUserApiTagTypes.Badges,
      ],
    }),
    // logout ...
    // defines a function that logs off users from the system
    logout: builder.mutation({
      async queryFn() {
        try {
          const auth = getAuth(authenticatorConfig);
          await signOut(auth);
          secureLocalStorage.removeItem("user");
          return { data: { success: true } };
        } catch (error) {
          console.debug("Error signing out:", error);
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      invalidatesTags: [
        FirebaseUserApiTagTypes.User,
        FirebaseUserApiTagTypes.Badges,
      ],
    }),
    // getBadgeValidationByBadgeKeys ...
    // defines a function that retrieves badge validation by keys
    getBadgeValidationByBadgeKeys: builder.query({
      async queryFn({ uid, keys = [] }) {
        try {
          if (!keys?.length) {
            return { data: false };
          }

          const docRef = doc(db, "users", uid);
          const docSnap = await getDoc(docRef);

          if (!docSnap.exists()) {
            return { error: { message: "User not found" } };
          }

          const userData = docSnap.data();
          const ownedBadges = userData?.badges ?? [];

          const allBadgesExist = keys.every((key) => ownedBadges.includes(key));
          return { data: allBadgesExist };
        } catch (error) {
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      providesTags: [FirebaseUserApiTagTypes.Badges],
    }),
    // getUserOwnedBadges ...
    // defines a function that retrieves user owned badges
    getUserOwnedBadges: builder.query({
      async queryFn(uid) {
        try {
          const docRef = doc(db, "users", uid);
          const docSnap = await getDoc(docRef);
          if (!docSnap.exists()) {
            return { error: { message: "User not found" } };
          } else {
            const userData = docSnap.data();
            return { data: userData?.badges || [] };
          }
        } catch (error) {
          return {
            error: {
              message: error.message,
              code: error.code,
            },
          };
        }
      },
      providesTags: [FirebaseUserApiTagTypes.Badges],
    }),
  }),
});

export const {
  useLazyGetUserDataByIdQuery,
  useGetUserDataByIdQuery,
  useGetUserByEmailAddressQuery,
  useLazyGetUserByEmailAddressQuery,
  useAuthenticateMutation,
  useUpdateUserByUidMutation,
  useLogoutMutation,
  useGetUserOwnedBadgesQuery,
  useLazyGetBadgeValidationByBadgeKeysQuery,
} = firebaseUserApi;
