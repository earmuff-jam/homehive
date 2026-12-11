import React from "react";

import { Navigate } from "react-router-dom";
import secureLocalStorage from "react-secure-storage";

import { Skeleton } from "@mui/material";
import { useGetUserDataByIdQuery } from "features/Api/firebaseUserApi";
import { HomeRouteUri } from "src/constants";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export default function AuthenticationGuard({ children }) {
  const user = getLoggedInUser();

  const { data: userDetails, isLoading: isUserDetailsLoading } =
    useGetUserDataByIdQuery(user?.uid, {
      skip: !user?.uid,
    });

  if (isUserDetailsLoading) return <Skeleton height="100%" />;

  try {
    const userID = userDetails.uid;
    // validate user id and role is not tampered
    if (userID != user?.uid || user?.role != userDetails?.role) {
      console.debug("Incorrect login detected");
      throw new Error("Incorrect login permission detected.");
    }
  } catch {
    console.debug("Unable to authenticate user");
    secureLocalStorage.removeItem("user");
    return <Navigate to={HomeRouteUri} replace />;
  }

  return children;
}
