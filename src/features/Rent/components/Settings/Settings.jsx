import React, { useState } from "react";

import { useSearchParams } from "react-router-dom";

import dayjs from "dayjs";

import {
  ConnectWithoutContactRounded,
  EmailRounded,
  PersonRounded,
} from "@mui/icons-material";
import {
  Box,
  Card,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import RowHeader from "common/RowHeader";
import relativeTime from "dayjs/plugin/relativeTime";
import { useGetUserDataByIdQuery } from "features/Api/firebaseUserApi";
import { useGetLatestSubscriptionByEmailQuery } from "features/Api/subscriptionApi";
import ExternalIntegrations from "features/Rent/components/ExternalIntegrations/ExternalIntegrations";
import ProfileDetails from "features/Rent/components/ProfileDetails/ProfileDetails";
import ManageSubscription from "features/Rent/components/Subscription/ManageSubscription";
import Templates from "features/Rent/components/Templates/Templates";
import { useAppTitle } from "hooks/useAppTitle";
import { Role } from "src/constants";
import { getLoggedInUser } from "src/utils/getLoggedInUser";
import { useValidateSubscription } from "src/utils/useValidateSubscription";

dayjs.extend(relativeTime);

const TabPanel = ({ children, value, index, ...rest }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...rest}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
};

export default function Settings() {
  useAppTitle("View Settings");

  const theme = useTheme();
  const user = getLoggedInUser();
  const [searchParams] = useSearchParams();
  const smallFormFactor = useMediaQuery(theme.breakpoints.down("sm"));

  const { data: userData, isLoading: isUserDataLoading } =
    useGetUserDataByIdQuery(user?.uid, {
      skip: !user?.uid,
    });

  const {
    data: latestSubscription = {},
    isLoading: isSubscriptionDetailsLoading,
  } = useGetLatestSubscriptionByEmailQuery(user?.email, {
    skip: !user?.email,
  });

  const isTenant = user?.role === Role.Tenant;
  const currentTab = Number(searchParams.get("tabIdx")) || 0;

  const [activeTab, setActiveTab] = useState(currentTab);

  const isSubscriptionValid = useValidateSubscription(
    latestSubscription,
    userData?.role,
    userData?.createdOn,
  );

  const handleTabChange = (_, newValue) => {
    setActiveTab(newValue);
  };

  const baseTabs = [
    {
      label: "Profile",
      icon: <PersonRounded fontSize="small" />,
      content: (
        <TabPanel value={activeTab} index={0}>
          <ProfileDetails />
        </TabPanel>
      ),
    },
  ];

  const propertyOwnerTabs = [
    {
      label: "Templates",
      icon: <EmailRounded fontSize="small" />,
      content: (
        <TabPanel value={activeTab} index={1}>
          <Templates />
        </TabPanel>
      ),
    },
    {
      label: "External Integrations",
      icon: <ConnectWithoutContactRounded fontSize="small" />,
      content: (
        <TabPanel value={activeTab} index={2}>
          <ExternalIntegrations />
        </TabPanel>
      ),
    },
  ];

  const tabConfig = [...baseTabs, ...(!isTenant ? propertyOwnerTabs : [])];

  if (isSubscriptionDetailsLoading || isUserDataLoading)
    return <Skeleton height="10rem" />;

  return (
    <>
      {!isSubscriptionValid && <ManageSubscription />}
      <Stack spacing={1} data-tour={"settings-0"}>
        <RowHeader
          title="Account Settings"
          sxProps={{
            textAlign: "left",
            fontWeight: "bold",
            color: "text.secondary",
          }}
          caption="Manage your profile data, preferences, and communication templates."
        />

        <Card elevation={0}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              "& .MuiTab-root": {
                minHeight: 64,
                textTransform: "none",
                fontSize: "0.95rem",
                fontWeight: 500,
              },
            }}
          >
            {tabConfig.map(({ label, icon }, idx) => (
              <Tab
                key={label}
                label={
                  !smallFormFactor && (
                    <Typography variant="subtitle2">{label}</Typography>
                  )
                }
                icon={icon}
                iconPosition="start"
                data-tour={`settings-${idx + 1}`}
              />
            ))}
          </Tabs>
        </Card>

        {tabConfig.map((tab, idx) => (
          <React.Fragment key={idx}>{tab.content}</React.Fragment>
        ))}
      </Stack>
    </>
  );
}
