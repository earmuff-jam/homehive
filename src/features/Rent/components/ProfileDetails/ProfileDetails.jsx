import React, { useEffect, useState } from "react";

import { Controller, useForm } from "react-hook-form";

import dayjs from "dayjs";

import { AddRounded, InfoRounded } from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Box,
  Card,
  CardActions,
  Chip,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import AButton from "common/AButton";
import ConfirmationBox, {
  DefaultConfirmationBoxProps,
} from "common/ConfirmationBox";
import CustomSnackbar from "common/CustomSnackbar";
import RowHeader from "common/RowHeader";
import TextFieldWithLabel from "common/TextFieldWithLabel";
import { useCreateStripeManageSubscriptionLinkMutation } from "features/Api/externalIntegrationsApi";
import {
  useGetUserDataByIdQuery,
  useUpdateUserByUidMutation,
} from "features/Api/firebaseUserApi";
import { useGetLatestSubscriptionByEmailQuery } from "features/Api/subscriptionApi";
import ViewOwnedBadges from "features/Rent/components/Badges/ViewOwnedBadges";
import { ProfileSubscriptionTooltip } from "features/Rent/components/ProfileDetails/ProfileSubscriptionTooltip";
import { StripePaymentStatusCompleted } from "features/Subscription/constants";
import { getCelebrations } from "src/utils/getCelebrations";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export default function ProfileDetails() {
  const user = getLoggedInUser();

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

  const [
    generateStripeManageSubscriptionLink,
    generateStripeManageSubscriptionLinkResult,
  ] = useCreateStripeManageSubscriptionLinkMutation();

  const [updateUser, updateUserResult] = useUpdateUserByUidMutation();

  const [showSnackbar, setShowSnackbar] = useState(false);
  const [showConfirmationBox, setShowConfirmationBox] = useState(
    DefaultConfirmationBoxProps,
  );

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      streetAddress: "",
      city: "",
      state: "",
      zipcode: "",
      cashAppTag: "",
    },
  });

  const onSubmit = (formData) => {
    updateUser({
      uid: user?.uid,
      newData: {
        ...formData,
        uid: user?.uid,
        googleAccountLinkedAt: userData?.googleAccountLinkedAt,
        googleDisplayName: userData?.googleDisplayName,
        email: userData?.email,
        googleLastLoginAt: userData?.googleLastLoginAt,
        googlePhotoURL: userData?.googlePhotoURL,
        updatedOn: dayjs().toISOString(),
        updatedBy: user?.uid,
      },
    });
    setShowSnackbar(true);
    getCelebrations.commonConfetti();
  };

  const handleSave = () => {
    setShowConfirmationBox({
      ...DefaultConfirmationBoxProps,
      value: true,
    });
  };

  const handleManageSubscription = (customerId) =>
    generateStripeManageSubscriptionLink({ customerId: customerId });

  const cashAppTag = watch("cashAppTag");

  useEffect(() => {
    if (
      generateStripeManageSubscriptionLinkResult.isSuccess &&
      !generateStripeManageSubscriptionLinkResult.isLoading
    ) {
      const secureURL = generateStripeManageSubscriptionLinkResult.data?.url;
      window.open(secureURL, "_blank", "noopener,noreferrer");
      return;
    }
  }, [generateStripeManageSubscriptionLinkResult.isLoading]);

  useEffect(() => {
    if (userData) {
      reset({
        firstName: userData?.firstName || "",
        lastName: userData?.lastName || "",
        phone: userData?.phone || "",
        streetAddress: userData?.streetAddress || "",
        city: userData?.city || "",
        state: userData?.state || "",
        zipcode: userData?.zipcode || "",
        cashAppTag: userData?.cashAppTag || "",
      });
    }
  }, [isUserDataLoading, reset]);

  if (isUserDataLoading || isSubscriptionDetailsLoading)
    return <Skeleton height="10rem" />;

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 4 }}>
        <Card
          elevation={0}
          sx={{ paddingX: 3, paddingTop: 3, textAlign: "center" }}
        >
          <Avatar
            sx={{
              width: 120,
              height: 120,
              mx: "auto",
              fontSize: "2.5rem",
              bgcolor: "primary.main",
            }}
            src={userData?.googlePhotoURL || ""}
          />

          <Typography variant="h6" fontWeight={600} color="textSecondary">
            {userData?.googleDisplayName}
          </Typography>
          <Typography variant="h6" fontWeight={600} color="textSecondary">
            {userData?.email}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.role}
          </Typography>
          {latestSubscription?.subscriptionStatus ===
            StripePaymentStatusCompleted && (
            <Tooltip
              title={
                <ProfileSubscriptionTooltip
                  data={latestSubscription}
                  isLoading={isSubscriptionDetailsLoading}
                />
              }
              slotProps={{
                tooltip: {
                  sx: {
                    padding: 0,
                  },
                },
              }}
            >
              <Box>
                <Chip
                  size="small"
                  color="primary"
                  label="Active Subscription"
                />
              </Box>
            </Tooltip>
          )}
          {latestSubscription?.subscriptionStatus ===
            StripePaymentStatusCompleted && (
            <CardActions sx={{ justifyContent: "flex-end" }}>
              <AButton
                label="Manage"
                variant="text"
                onClick={() =>
                  handleManageSubscription(latestSubscription?.stripeCustomerId)
                }
              />
            </CardActions>
          )}
        </Card>
      </Grid>

      <Grid size={{ xs: 12, md: 8 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card
            elevation={0}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              padding: 2,
            }}
          >
            <RowHeader
              title="Personal Information"
              caption="View or edit your personal information"
              sxProps={{
                textAlign: "left",
                color: "text.secondary",
              }}
            />

            {/* First and Last Name */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
              <Controller
                name="firstName"
                control={control}
                rules={{
                  required: "First name is required",
                  validate: (value) =>
                    value.trim().length > 3 ||
                    "First name must be more than 3 characters",
                  maxLength: {
                    value: 150,
                    message: "First name should be less than 150 characters",
                  },
                }}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    label="First Name *"
                    id="firstName"
                    name="firstName"
                    placeholder="Enter your first name"
                    error={!!errors.firstName}
                    errorMsg={errors.firstName?.message}
                    fullWidth
                  />
                )}
              />

              <Controller
                name="lastName"
                control={control}
                rules={{
                  required: "Last name is required",
                  validate: (value) =>
                    value.trim().length > 0 || "Last name is required",
                  maxLength: {
                    value: 150,
                    message: "Last name should be less than 150 characters",
                  },
                }}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    label="Last Name *"
                    id="lastName"
                    name="lastName"
                    placeholder="Enter your Last Name"
                    error={!!errors.lastName}
                    errorMsg={errors.lastName?.message}
                    fullWidth
                  />
                )}
              />
            </Stack>

            {/* Email and Phone Number */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
              <TextFieldWithLabel
                label="Email address *"
                id="email"
                name="email"
                placeholder="Email Address"
                value={userData?.email || ""}
                isDisabled
                errorMsg=""
                labelIcon={<InfoRounded fontSize="small" color="secondary" />}
                labelIconHelper="Editing an email address is prevented by default."
              />

              <Controller
                name="phone"
                control={control}
                rules={{
                  required: "Phone number is required",
                  pattern: {
                    value: /^\d{10}$/,
                    message: "Phone number must be a valid 10-digit number",
                  },
                }}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    label="Phone Number *"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    error={!!errors.phone}
                    errorMsg={errors.phone?.message}
                  />
                )}
              />
            </Stack>

            {/* Street Address */}
            <Controller
              name="streetAddress"
              control={control}
              rules={{
                required: "Street address is required",
                maxLength: {
                  value: 150,
                  message: "Street address should be less than 150 characters",
                },
              }}
              render={({ field }) => (
                <TextFieldWithLabel
                  {...field}
                  label="Street Address *"
                  id="streetAddress"
                  name="streetAddress"
                  placeholder="Enter your primary street address"
                  error={!!errors.streetAddress}
                  errorMsg={errors.streetAddress?.message}
                />
              )}
            />

            {/* City, State, Zip Code */}
            <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
              <Controller
                name="city"
                control={control}
                rules={{
                  required: "City is required",
                  maxLength: {
                    value: 150,
                    message: "City should be less than 150 characters",
                  },
                }}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    label="City *"
                    id="city"
                    name="city"
                    placeholder="City"
                    error={!!errors.city}
                    errorMsg={errors.city?.message}
                  />
                )}
              />
              <Controller
                name="state"
                control={control}
                rules={{
                  required: "State is required",
                  minLength: {
                    value: 2,
                    message: "State is required in the form of XX. Eg, AZ",
                  },
                  maxLength: {
                    value: 2,
                    message: "State is required in the form of XX. Eg, AZ",
                  },
                }}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    label="State *"
                    id="state"
                    name="state"
                    placeholder="State"
                    error={!!errors.state}
                    errorMsg={errors.state?.message}
                  />
                )}
              />
              <Controller
                name="zipcode"
                control={control}
                rules={{
                  required: "Zip Code is required",
                  pattern: {
                    value: /^\d{5}$/,
                    message: "Zip Code should be exactly 5 digits",
                  },
                }}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    label="Zip Code *"
                    id="zipcode"
                    name="zipcode"
                    placeholder="Zip Code"
                    error={!!errors.zipcode}
                    errorMsg={errors.zipcode?.message}
                  />
                )}
              />
            </Stack>

            <Alert severity="error">
              <Typography variant="subtitle2" fontWeight={600}>
                Important: Cash App Payment Disclaimer
              </Typography>
              <Typography variant="body2">
                By adding your Cash App tag, you acknowledge that you are solely
                responsible for managing and verifying payments received through
                Cash App, maintaining payment records, handling disputes or
                refunds, and complying with any applicable tax reporting and
                legal obligations. We do not process, collect, verify, or
                guarantee payments made through Cash App.
              </Typography>
            </Alert>
            {!cashAppTag ? (
              <Box>
                <AButton
                  label="Add Cashapp Tag"
                  variant="outlined"
                  onClick={() => setValue("cashAppTag", " ")}
                  startIcon={<AddRounded fontSize="small" />}
                />
              </Box>
            ) : (
              <Controller
                name="cashAppTag"
                control={control}
                render={({ field }) => (
                  <TextFieldWithLabel
                    {...field}
                    fullWidth
                    id="cashAppTag"
                    name="cashAppTag"
                    label="Cash App Tag"
                    placeholder="Enter your cash app tag"
                    error={!!errors.cashAppTag}
                    errorMsg={errors.cashAppTag?.message}
                    labelIcon={
                      <InfoRounded fontSize="small" color="secondary" />
                    }
                    labelIconHelper="Allows tenants to find your cashapp tag when saved."
                  />
                )}
              />
            )}
            <Box>
              <AButton
                label="Save"
                variant="contained"
                onClick={handleSave}
                disabled={!isValid}
                loading={updateUserResult.isLoading}
              />
            </Box>
            <Typography variant="caption" sx={{ fontStyle: "italic" }}>
              Last login around&nbsp;
              {dayjs(userData?.googleLastLoginAt).fromNow() ||
                dayjs().fromNow()}
            </Typography>
            <Divider />
            <ViewOwnedBadges />
          </Card>
        </form>
      </Grid>

      <ConfirmationBox
        isOpen={showConfirmationBox.value}
        title="Confirm profile changes"
        captionText={
          cashAppTag?.trim()
            ? "Adding your Cash App tag allows renters to pay you using Cash App. Would you like to continue?"
            : "Are you sure you want to update your profile details?"
        }
        handleConfirm={() => {
          handleSubmit(onSubmit)();
          setShowConfirmationBox(DefaultConfirmationBoxProps);
        }}
        handleCancel={() => setShowConfirmationBox(DefaultConfirmationBoxProps)}
      />

      <CustomSnackbar
        showSnackbar={showSnackbar}
        setShowSnackbar={setShowSnackbar}
        title="Changes saved."
      />
    </Grid>
  );
}
