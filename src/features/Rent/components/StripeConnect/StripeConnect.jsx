import React, { useEffect, useState } from "react";

import dayjs from "dayjs";

import {
  HelpOutlineRounded,
  SecurityRounded,
  SupportAgentRounded,
} from "@mui/icons-material";
import { Box, Card, Grid, Skeleton } from "@mui/material";
import RowHeader from "common/RowHeader";
import {
  useCheckStripeAccountStatusQuery,
  useCreateSecureStripeLoginLinkMutation,
  useCreateStripeAccountLinkMutation,
  useCreateStripeAccountMutation,
  useGetRecentTransactionsQuery,
} from "features/Api/externalIntegrationsApi";
import {
  useGetUserDataByIdQuery,
  useUpdateUserByUidMutation,
} from "features/Api/firebaseUserApi";
import HelpAndSupport from "features/Rent/components/ExternalIntegrations/HelpAndSupport";
import BankAccountInformation from "features/Rent/components/StripeConnect/BankAccountInformation";
import ConnectionAlert from "features/Rent/components/StripeConnect/ConnectionAlert";
import ConnectionButton from "features/Rent/components/StripeConnect/ConnectionButton";
import ConnectionStatus from "features/Rent/components/StripeConnect/ConnectionStatus";
import PaymentPricingInfo from "features/Rent/components/StripeConnect/PaymentPricingInfo";
import RecentTransactions from "features/Rent/components/StripeConnect/RecentTransactions";
import {
  STRIPE_ACCOUNT_TYPE,
  STRIPE_STATUS_TYPE,
} from "features/Rent/constants";
import { getStripeFailureReasons } from "features/Rent/utils/getStripeFailureReasons";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

const STRIPE_CONNECT_MENU_OPTIONS = [
  {
    id: 1,
    title: "Setup guide",
    caption: "Instructions for connecting Stripe",
    icon: (
      <HelpOutlineRounded sx={{ fontSize: 32, color: "primary.main", mb: 1 }} />
    ),
    buttonText: "View guide",
    to: "https://docs.stripe.com/get-started/account/set-up",
  },
  {
    id: 2,
    title: "Contact Support",
    caption: "Stripe help and support",
    icon: (
      <SupportAgentRounded
        sx={{ fontSize: 32, color: "primary.main", mb: 1 }}
      />
    ),
    buttonText: "Contact us",
    to: "https://support.stripe.com/",
  },
  {
    id: 3,
    title: "Security & Compliance",
    caption: "Learn about PCI compliance",
    icon: (
      <SecurityRounded sx={{ fontSize: 32, color: "primary.main", mb: 1 }} />
    ),
    buttonText: "View Compliance",
    to: "https://stripe.com/guides/pci-compliance",
  },
];

export default function StripeConnect() {
  const user = getLoggedInUser();

  const { data: userData, isLoading: isUserDataFromDbLoading } =
    useGetUserDataByIdQuery(user?.uid, {
      skip: !user?.uid,
    });

  const {
    data: recentTransactions = {},
    isLoading: isRecentTransactionsLoading,
  } = useGetRecentTransactionsQuery(
    {
      userId: userData?.uid,
      stripeAccountId: userData?.stripeAccountId,
    },
    {
      skip: !userData?.stripeAccountId,
    },
  );

  const [updateUser] = useUpdateUserByUidMutation();
  const [
    createStripeAccount,
    {
      isLoading: isCreateStripeAccountLoading,
      isSuccess: isCreateStripeAccountSuccess,
      data: createStripeAccountData,
    },
  ] = useCreateStripeAccountMutation();

  const [
    createSecureAccountLink,
    {
      isLoading: isCreateSecureAccountLinkLoading,
      isSuccess: isCreateSecureAccountLinkSuccess,
      data: createSecureAccountLinkData,
    },
  ] = useCreateStripeAccountLinkMutation();

  // allow users to change stripe payment info securely
  const [
    createSecureStripeLoginLink,
    {
      isLoading: isCreateSecureStripeLoginLinkLoading,
      isSuccess: isCreateSecureStripeLoginLinkSuccess,
      data: createSecureStripeLoginLinkData,
    },
  ] = useCreateSecureStripeLoginLinkMutation();

  const {
    data: stripeStatus,
    isLoading: isStripeStatusLoading,
    isSuccess: isStripeStatusSuccess,
  } = useCheckStripeAccountStatusQuery(userData?.stripeAccountId, {
    skip: !userData?.stripeAccountId,
  });

  const [stripeAlert, setStripeAlert] = useState(null);
  const [stripeAccountData, setStripeAccountData] = useState(null);

  const isUserConnectedToStripe = userData?.stripeAccountIsActive;

  const handleCreateStripe = () => {
    // connect stripe if there is no previous connection
    if (!userData?.stripeAccountId) {
      createStripeAccount({ email: userData?.email });
    } else {
      updateUser({
        uid: userData?.uid,
        newData: {
          stripeAccountIsActive: true,
          updatedOn: dayjs().toISOString(),
          updatedBy: user?.uid,
        },
      });
    }
  };

  useEffect(() => {
    if (isCreateSecureAccountLinkSuccess && !isCreateSecureAccountLinkLoading) {
      window.open(
        createSecureAccountLinkData?.url,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }
  }, [isCreateSecureAccountLinkLoading]);

  useEffect(() => {
    if (isCreateStripeAccountSuccess && !isCreateStripeAccountLoading) {
      updateUser({
        uid: userData?.uid,
        newData: {
          stripeAccountId: createStripeAccountData?.accountId,
          stripeAccountType: STRIPE_ACCOUNT_TYPE.Owner,
          stripeAccountIsActive: true,
          updatedOn: dayjs().toISOString(),
          updatedBy: user?.uid,
        },
      });
    }
  }, [isCreateStripeAccountLoading]);

  useEffect(() => {
    if (
      isCreateSecureStripeLoginLinkSuccess &&
      !isCreateSecureStripeLoginLinkLoading
    ) {
      window.open(
        createSecureStripeLoginLinkData?.url,
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }
  }, [isCreateSecureStripeLoginLinkLoading]);

  useEffect(() => {
    if (!isStripeStatusLoading && isStripeStatusSuccess) {
      const { status, bankAccount } = stripeStatus;

      if (bankAccount) {
        setStripeAccountData({
          stripeAccountHolderName: bankAccount?.stripeAccountHolderName,
          stripeAccountHolderLastFour: bankAccount?.stripeAccountHolderLastFour,
          stripeAccountType: bankAccount?.stripeAccountType,
          stripeRoutingNumber: bankAccount?.stripeRoutingNumber,
          stripeBankAccountName: bankAccount?.stripeBankAccountName,
          stripeBankAccountCountry: bankAccount?.stripeBankAccountCountry,
          stripeBankAccountCurrencyMode:
            bankAccount?.stripeBankAccountCurrencyMode,
        });
      }

      if (status) {
        if (
          status.details_submitted &&
          status.charges_enabled &&
          status.payouts_enabled
        ) {
          setStripeAlert({
            type: STRIPE_STATUS_TYPE.SUCCESS.type,
            label: STRIPE_STATUS_TYPE.SUCCESS.label,
            msg: STRIPE_STATUS_TYPE.SUCCESS.msg,
          });
        } else {
          const reasons = getStripeFailureReasons(status);
          setStripeAlert({
            type: STRIPE_STATUS_TYPE.FAILURE.type,
            label: STRIPE_STATUS_TYPE.FAILURE.label,
            msg: STRIPE_STATUS_TYPE.FAILURE.msg,
            reasons: reasons,
          });
        }
      }
    }
  }, [isStripeStatusSuccess, stripeStatus]);

  if (isUserDataFromDbLoading || isStripeStatusLoading)
    return <Skeleton height="10rem" width="100%" />;

  return (
    <Grid container spacing={1}>
      {/* Connection Status Card */}
      <Grid size={{ xs: 12 }}>
        <Card elevation={0} sx={{ p: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <RowHeader
              title="Account Connection"
              caption="View details about your financial institution"
              sxProps={{ textAlign: "left" }}
            />
            <Box
              sx={{
                ml: "auto",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <ConnectionStatus
                stripeAlert={stripeAlert}
                isUserConnectedToStripe={isUserConnectedToStripe}
                handleUnlink={() =>
                  updateUser({
                    uid: userData?.uid,
                    newData: {
                      stripeAccountIsActive: false,
                      updatedOn: dayjs().toISOString(),
                      updatedBy: user?.uid,
                    },
                  })
                }
              />
            </Box>
          </Box>

          <ConnectionAlert
            stripeAlert={stripeAlert}
            isUserConnectedToStripe={isUserConnectedToStripe}
          />

          <ConnectionButton
            userData={userData}
            stripeAlert={stripeAlert}
            handleCreateStripe={handleCreateStripe}
            isUserConnectedToStripe={isUserConnectedToStripe}
            handleStripeOnboardingSetup={() =>
              createSecureAccountLink({
                accountId: userData?.stripeAccountId,
              })
            }
            isLaoding={
              isCreateStripeAccountLoading || isCreateSecureAccountLinkLoading
            }
          />
        </Card>
      </Grid>

      {/* Bank Account Information */}
      <Grid size={{ xs: 12, md: 6 }}>
        <BankAccountInformation
          stripeAlert={stripeAlert}
          stripeAccountData={stripeAccountData}
          isUserConnectedToStripe={isUserConnectedToStripe}
          handleManageStripeAccount={() =>
            createSecureStripeLoginLink(userData?.stripeAccountId)
          }
        />
      </Grid>
      {/* Bank Account Information */}
      <Grid size={{ xs: 12, md: 6 }}>
        <PaymentPricingInfo />
      </Grid>

      {/* Transaction History Preview */}
      <Grid size={{ xs: 12 }}>
        <RecentTransactions
          transactions={recentTransactions?.transactions?.data || []}
          loading={isRecentTransactionsLoading}
        />
      </Grid>

      {/* Help & Support */}
      <Grid size={{ xs: 12 }}>
        <HelpAndSupport options={STRIPE_CONNECT_MENU_OPTIONS} />
      </Grid>
    </Grid>
  );
}
