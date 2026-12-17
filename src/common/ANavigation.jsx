import { createContext, useContext, useEffect } from "react";
import React from "react";

import { useLocation } from "react-router-dom";

import dayjs from "dayjs";

import { useGetCurrentIPAddressQuery } from "features/Api/analyticsApi";
import { addDoc, collection } from "firebase/firestore";
import { analyticsFirestore } from "src/config";
import { FEATURE_FLAG_CONSTANTS } from "src/constants";
import { getIsSelectedFeatureEnabled } from "src/utils/getIsSelectedFeatureEnabled";

const NavigationContext = createContext();
const analyticsEnabled = getIsSelectedFeatureEnabled(
  FEATURE_FLAG_CONSTANTS.Analytics,
);

export const NavigationProvider = ({ children }) => {
  const { pathname } = useLocation();
  const userIPAddress = localStorage?.getItem("ip");

  useGetCurrentIPAddressQuery(undefined, {
    skip: !!userIPAddress,
  });

  useEffect(() => {
    if (analyticsEnabled) {
      const logUserAnalyticsToFirestore = async () => {
        try {
          if (pathname) {
            const analytics = collection(analyticsFirestore, "analytics");
            await addDoc(analytics, {
              ipAddress: userIPAddress,
              url: pathname,
              currentTime: dayjs().toISOString(),
            });
          }
        } catch (error) {
          console.debug("Error logging page location:", error);
        }
      };

      logUserAnalyticsToFirestore();
    }
  }, [pathname]);

  return (
    <NavigationContext.Provider value={{ pathname }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useLocationContext = () => useContext(NavigationContext);
