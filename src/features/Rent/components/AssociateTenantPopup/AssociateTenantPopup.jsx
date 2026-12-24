import React, { useEffect, useMemo, useState } from "react";

import { Controller, useForm } from "react-hook-form";

import { v4 as uuidv4 } from "uuid";

import dayjs from "dayjs";

import {
  AutorenewOutlined,
  InfoRounded,
  UpdateRounded,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  MenuItem,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { LocalizationProvider, MobileDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AButton from "common/AButton";
import CustomSnackbar from "common/CustomSnackbar";
import TextFieldWithLabel from "common/TextFieldWithLabel";
import { useSendEmailMutation } from "features/Api/externalIntegrationsApi";
import {
  useLazyGetBadgeValidationByBadgeKeysQuery,
  useUpdateUserByUidMutation,
} from "features/Api/firebaseUserApi";
import { useAssociateTenantMutation } from "features/Api/tenantsApi";
import TenantEmailAutocomplete from "features/Rent/components/AssociateTenantPopup/TenantEmailAutocomplete";
import {
  ASSOCIATED_TENANT_BADGES,
  ASSOCIATE_TENANT_LEASE_OPTIONS,
  EMAIL_SERVICE_NOTIFICATION_TYPE,
} from "features/Rent/constants";
import { getAppendDisclaimer } from "features/Rent/utils/getAppendDisclaimer";
import { getEmailMessage } from "features/Rent/utils/getEmailMessage";
import { getSendEmailNotification } from "features/Rent/utils/getSendEmailNotification";
import { getCelebrations } from "src/utils/getCelebrations";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export default function AssociateTenantPopup({
  closeDialog,
  property,
  tenants,
  refetchGetProperty,
}) {
  const user = getLoggedInUser();
  const [
    associateTenant,
    {
      isLoading: isAssociateTenantLoading,
      isSuccess: isAssociateTenantSuccess,
      originalArgs: associateTenantOriginalArgs,
    },
  ] = useAssociateTenantMutation();

  const [
    validateBadge,
    {
      data: badgeExists = false,
      isLoading: isValidateBadgeLoading,
      isSuccess: isValidateBadgeSuccess,
      originalArgs: validateBadgeOriginalArgs,
    },
  ] = useLazyGetBadgeValidationByBadgeKeysQuery();

  const [sendEmail] = useSendEmailMutation();
  const [updateUser] = useUpdateUserByUidMutation();

  const [showSnackbar, setShowSnackbar] = useState(false);

  const existingPrimaryPOC =
    tenants?.filter((tenant) => tenant?.isPrimary)?.length > 0;

  const {
    control,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    setValue,
    register,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      startDate: dayjs().toISOString(),
      term: ASSOCIATE_TENANT_LEASE_OPTIONS.find(
        (leaseOption) => leaseOption.amount === 12,
      ).value,
      taxRate: 1,
      rent: 0,
      initialLateFee: 75,
      dailyLateFee: 10,
      initialAnimalVoilationFee: 300,
      dailyAnimalVoilationFee: 25,
      returnedPaymentFee: 75,
      gracePeriod: 3,
      isAutoRenewPolicySet: false,
      autoRenewDays: 10,
      isPrimary: false,
      isSoR: false,
      assignedRoomName: "",
      guestsPermittedStayDays: 15,
      tripCharge: 60,
      allowKeyboxSince: 4,
      removeKeyboxFee: 50,
      inventoryCompleteWithin: 10,
      rentDueDate: 4, // how many days the rent can be delayed from due date
    },
  });

  const onSubmit = async (data) => {
    const draftData = { ...data };

    if (!draftData.isSoR) {
      delete draftData.assignedRoomName;
    }

    // first associated tenant is primary
    if (!existingPrimaryPOC) {
      draftData.isPrimary = true;
    }

    draftData.id = uuidv4();
    draftData.isActive = true;
    draftData.propertyId = property.id;
    draftData.propertyName = property.name;
    draftData.createdBy = user?.uid;
    draftData.createdOn = dayjs().toISOString();
    draftData.updatedBy = user?.uid;
    draftData.updatedOn = dayjs().toISOString();

    associateTenant({ draftData, property });
  };

  const isAutoRenewPolicySet = watch("isAutoRenewPolicySet");

  const dailyLateFee = watch("dailyLateFee");
  const initialLateFee = watch("initialLateFee");

  const showLateFeeAlert = useMemo(() => {
    const totalLateFeePerDay =
      Number(initialLateFee || 0) + Number(dailyLateFee || 0);
    const totalPropertyFee =
      Number(property?.rent || 0) + Number(property?.additionalRent || 0);

    return totalLateFeePerDay > totalPropertyFee * 0.12 || false;
  }, [property, initialLateFee, dailyLateFee]);

  useEffect(() => {
    if (property) {
      setValue("rent", Number(property?.rent || 0));
    }
  }, [property]);

  useEffect(() => {
    if (isAssociateTenantSuccess) {
      setShowSnackbar(true);

      const allocatedBadge =
        ASSOCIATED_TENANT_BADGES[tenants?.length + 1]?.value;
      allocatedBadge &&
        validateBadge({ uid: user?.uid, keys: [allocatedBadge] });

      const emailMsgWithDisclaimer = getAppendDisclaimer(
        getEmailMessage(
          EMAIL_SERVICE_NOTIFICATION_TYPE.User.AddNotice,
          associateTenantOriginalArgs?.property?.name,
        ),
        user?.email,
      );

      getSendEmailNotification({
        to: associateTenantOriginalArgs?.draftData.email,
        subject: `${EMAIL_SERVICE_NOTIFICATION_TYPE.User.AddNotice} - ${associateTenantOriginalArgs?.property?.name}`,
        body: emailMsgWithDisclaimer,
        ccEmailIds: [user?.email],
        sendEmail,
      });

      reset();
      closeDialog();
      refetchGetProperty();
      getCelebrations.commonConfetti();
    }
  }, [isAssociateTenantLoading]);

  useEffect(() => {
    if (!isValidateBadgeLoading && isValidateBadgeSuccess) {
      if (!badgeExists) {
        updateUser({
          uid: user?.uid,
          newData: {
            badges: validateBadgeOriginalArgs?.keys,
          },
        });
      }
    }
  }, [isValidateBadgeLoading]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Divider>
        <Typography variant="caption"> Lease Information </Typography>
      </Divider>
      <Stack spacing={2}>
        {/* Lease Start Date */}
        <Box sx={{ flex: 1 }}>
          <Controller
            name="startDate"
            control={control}
            defaultValue={null}
            rules={{ required: "Start date is required" }}
            render={({ field }) => (
              <Box width="100%">
                <Typography
                  variant="body2"
                  color="textSecondary"
                  fontWeight="medium"
                >
                  Lease start date *
                </Typography>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <MobileDatePicker
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: "small",
                      },
                    }}
                    value={field.value ? dayjs(field.value) : null}
                    onChange={(date) => field.onChange(date?.toISOString())}
                  />
                </LocalizationProvider>
              </Box>
            )}
          />
        </Box>

        {/* Lease Term */}
        <Controller
          name="term"
          control={control}
          render={({ field }) => (
            <FormControl
              fullWidth
              size="small"
              variant="standard"
              error={!!errors.term}
            >
              <Typography variant="caption" gutterBottom>
                Select lease term length *
              </Typography>
              <Select
                {...field}
                labelId="lease-term-label"
                displayEmpty
                variant="outlined"
                size="small"
              >
                <MenuItem value="" disabled>
                  <em>Select Lease Term</em>
                </MenuItem>
                {ASSOCIATE_TENANT_LEASE_OPTIONS.map((option) => (
                  <MenuItem key={option.id} value={option?.value}>
                    {option?.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          )}
        />

        {/* Tax Rate and Rent */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={1}>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="The tax rate applied in percentage. Set 1 for default value.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">Standard Tax rate *</Typography>
              </Stack>
            }
            id="taxRate"
            placeholder="Standard tax rate. Eg, 1"
            errorMsg={errors.taxRate?.message}
            inputProps={register("taxRate", {
              required: "Tax rate is required.",
              pattern: {
                value: /^\d+(\.\d{1,2})?$/,
                message: "Must be a valid number with up to 2 decimals.",
              },
            })}
          />

          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Monthly rent amount is the populated from the property details">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2" disabled>
                  Monthly Rent Amount
                </Typography>
              </Stack>
            }
            id="rent"
            isDisabled
            placeholder="Monthly rent amount. Eg, 2150.00"
            errorMsg={errors.rent?.message}
            inputProps={register("rent")}
          />
        </Stack>

        <Divider>
          <Typography variant="caption"> Charges and Fees </Typography>
        </Divider>

        {showLateFeeAlert && (
          <Alert severity="error">
            <Typography variant="subtitle2">
              Late fee should not be greater than 12% of total property cost.
            </Typography>
          </Alert>
        )}

        {/* Initial Late Fee and Daily Late Fee */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Initial Late fee is the late fee applied the first day after the grace period is over. Eg, an initial late fee would be eg, $75.00">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "0.875rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">Initial Late fee *</Typography>
              </Stack>
            }
            id="initialLateFee"
            placeholder="Initial Late fee. Eg, 75.00"
            errorMsg={errors.initialLateFee?.message}
            inputProps={{
              ...register("initialLateFee", {
                required:
                  "Initial Late Fee is required and must be in number format.",
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message:
                    "Initial late fee must be a valid amount (e.g. 75.00)",
                },
              }),
            }}
          />
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Daily Late fee is the late fee applied after the grace period is over. Eg, 10$ per day daily rental fee should be 10.00">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "0.875rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">Late fee / day *</Typography>
              </Stack>
            }
            id="dailyLateFee"
            placeholder="Daily late fee. Eg, 5.00"
            errorMsg={errors.dailyLateFee?.message}
            inputProps={{
              ...register("dailyLateFee", {
                required:
                  "Daily Late Fee is required and must be in number format.",
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message:
                    "Daily late fee must be valid amount per day. Eg, 10.00",
                },
              }),
            }}
          />
        </Stack>

        {/* Initial animal voilation fee and daily animal voilation fee */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Initial Animal Voilation Fee is the voilation fee applied the first day after the voilation was noted. Eg, an initial animal voilation fee would be eg, $300.00">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "0.875rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">
                  Initial Animal Voilation Fee *
                </Typography>
              </Stack>
            }
            id="initialAnimalVoilationFee"
            placeholder="Initial Animal Voilation fee. Eg, 300.00"
            errorMsg={errors.initialAnimalVoilationFee?.message}
            inputProps={{
              ...register("initialAnimalVoilationFee", {
                required:
                  "Initial Animal Voilation Fee is required and must be in number format.",
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message:
                    "Initial animal voilation fee must be a valid amount (e.g. 300.00)",
                },
              }),
            }}
          />
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Animal voilation fee is the fee applied after the grace period is over. Eg, 10$ per day daily fee should be 10.00">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "0.875rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">
                  Animal voilation fee / day *
                </Typography>
              </Stack>
            }
            id="dailyAnimalVoilationFee"
            placeholder="Daily Animal voilation fee. Eg, 5.00"
            errorMsg={errors.dailyAnimalVoilationFee?.message}
            inputProps={{
              ...register("dailyAnimalVoilationFee", {
                required:
                  "Daily Animal voilation fee is required and must be in number format.",
                pattern: {
                  value: /^\d+(\.\d{1,2})?$/,
                  message:
                    "Daily Animal voilation fee must be valid amount per day. Eg, 10.00",
                },
              }),
            }}
          />
        </Stack>

        <TextFieldWithLabel
          label={
            <Stack direction="row" alignItems="center">
              <Tooltip title="Fee amount when payment is incomplete or not processed properly.">
                <InfoRounded
                  color="secondary"
                  fontSize="small"
                  sx={{ fontSize: "1rem", margin: "0.2rem" }}
                />
              </Tooltip>
              <Typography variant="subtitle2">
                Fee associated with each return *
              </Typography>
            </Stack>
          }
          id="returnedPaymentFee"
          placeholder="Enter returned payment fee in exact amount. Eg, 7.25"
          errorMsg={errors.returnedPaymentFee?.message}
          inputProps={{
            ...register("returnedPaymentFee", {
              required: "Returned payment fee is required",
              pattern: {
                value: /^\d+(\.\d{1,2})?$/,
                message:
                  "Returned payment fee should be in dollar format. Eg, 7.25",
              },
            }),
          }}
        />

        {/* Grace period */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="The number of days of grace period provided to the tenant. A default value of 3 is provided to the user by default. Property owners are encouraged to keep the default days as is for tenant feasibility.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2"> Grace period *</Typography>
              </Stack>
            }
            id="gracePeriod"
            placeholder="The days before the late fee is calculated"
            errorMsg={errors.gracePeriod?.message}
            inputProps={{
              ...register("gracePeriod", {
                required:
                  "Grace period is required and must be in number format.",
                pattern: {
                  value: /\d+/,
                  message: "Must be a valid amount (e.g. 10)",
                },
              }),
            }}
          />
        </Stack>

        <Divider>
          <Typography variant="caption"> Tenant Information </Typography>
        </Divider>

        <TenantEmailAutocomplete
          errors={errors}
          control={control}
          setError={setError}
          clearErrors={clearErrors}
          propertyId={property?.id}
        />

        <Stack>
          {isAutoRenewPolicySet && errors.autoRenewDays?.message && (
            <Alert severity="warning">
              <Typography variant="subtitle2">
                Autorenew is limited to 10 days to give time for tenants to
                consider lease options.
              </Typography>
            </Alert>
          )}
          <Controller
            name="isAutoRenewPolicySet"
            control={control}
            defaultValue={false}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <AutorenewOutlined fontSize="small" />
                    <Typography variant="subtitle2">
                      {`Setup auto renewal for ${property?.name}`}
                    </Typography>
                    <Tooltip title="Auto renewal support includes the ability to auto renew lease as the rental time comes closer to an end. For auto renewal process to work smoothly please ensure that all required values are entered correctly to the best of your knowledge.">
                      <InfoRounded
                        color="secondary"
                        fontSize="small"
                        sx={{ fontSize: "1rem", margin: "0.2rem" }}
                      />
                    </Tooltip>
                  </Stack>
                }
              />
            )}
          />
          {isAutoRenewPolicySet && (
            <TextFieldWithLabel
              label={
                <Stack direction="row" alignItems="center">
                  <Tooltip title="Enter the amount of days you would like the auto renewal notice to be sent within. Eg, 10 days.">
                    <InfoRounded
                      color="secondary"
                      fontSize="small"
                      sx={{ fontSize: "1rem", margin: "0.2rem" }}
                    />
                  </Tooltip>
                  <Typography variant="subtitle2">
                    Send auto renewal notice in *
                  </Typography>
                </Stack>
              }
              id="autoRenewDays"
              placeholder="Enter the exact days to send the lease in. Eg, 10"
              errorMsg={errors.autoRenewDays?.message}
              inputProps={{
                ...register("autoRenewDays", {
                  required: "Auto renewal days is required",
                  pattern: {
                    value: /^\d+$/,
                    message:
                      "Auto renewal days must be a valid number (e.g. 9)",
                  },
                  max: {
                    value: 10,
                    message:
                      "Auto renewal days must be less or equal to 10 days",
                  },
                }),
              }}
            />
          )}
        </Stack>

        <Stack>
          <Controller
            name="isPrimary"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    {...field}
                    checked={field.value}
                    disabled={existingPrimaryPOC}
                  />
                }
                label="Primary point of contact (PoC)"
              />
            )}
          />
        </Stack>

        <Divider>
          <Typography variant="caption">Permits and Responsibilites</Typography>
        </Divider>

        {/* guestsPermittedStayDays and owner trip charge */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Enter the amount of days the tenant can have guests in the property without informing the owner.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">
                  Guests permitted stay days
                </Typography>
              </Stack>
            }
            id="guestsPermittedStayDays"
            placeholder="Enter the number of days tenant's guests are permitted to stay. Eg, 15."
            errorMsg={errors.guestsPermittedStayDays?.message}
            inputProps={{
              ...register("guestsPermittedStayDays", {
                required: "Guest permitted stay days is required",
                pattern: {
                  value: /^\d+$/,
                  message:
                    "Guest permitted stay days must be a valid days (e.g. 60)",
                },
              }),
            }}
          />

          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Enter the charge amount tenants would incur when they request assistance.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">Owner trip charge</Typography>
              </Stack>
            }
            id="tripCharge"
            placeholder="Enter the charge amount tenants incur when they request assistance. Eg, 60."
            errorMsg={errors.tripCharge?.message}
            inputProps={{
              ...register("tripCharge", {
                required: "Owner trip charge is required",
                pattern: {
                  value: /^\d+$/,
                  message: "Owner trip charge must be a valid days (e.g. 60)",
                },
              }),
            }}
          />
        </Stack>

        {/* keybox information */}
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="Enter the amount of days allowed for the owner to setup a keybox for the property for new prospective tenants.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">
                  Allow keybox since *
                </Typography>
              </Stack>
            }
            id="allowKeyboxSince"
            placeholder="Enter the number of days allowed to setup a keybox. Eg, 4."
            errorMsg={errors.allowKeyboxSince?.message}
            inputProps={{
              ...register("allowKeyboxSince", {
                required: "Allow keybox since days is required",
                pattern: {
                  value: /^\d+$/,
                  message:
                    "Allow keybox since days must be a valid days (e.g. 4)",
                },
              }),
            }}
          />

          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="The cost tenant can pay to remove the keybox. Eg, 45.00.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">Remove keybox fee *</Typography>
              </Stack>
            }
            id="removeKeyboxFee"
            placeholder="Enter fee associated with removing the keybox. Eg, 45."
            errorMsg={errors.removeKeyboxFee?.message}
            inputProps={{
              ...register("removeKeyboxFee", {
                required: "Remove keybox fee is required",
                pattern: {
                  value: /^\d+$/,
                  message: "Remove keybox fee must be a valid days (e.g. 60)",
                },
              }),
            }}
          />

          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="The number of late days payment can be accepted on from the due date. Eg, 4.">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">Rent due date *</Typography>
              </Stack>
            }
            id="rentDueDate"
            placeholder="Enter the days past the start date the rent is due. Eg, 4."
            errorMsg={errors.rentDueDate?.message}
            inputProps={{
              ...register("rentDueDate", {
                required: "Rent due date is required",
                pattern: {
                  value: /^\d+$/,
                  message: "Rent due date must be a valid days (e.g. 5)",
                },
              }),
            }}
          />
        </Stack>

        {/* Tenant must complete inventory within */}
        <Stack>
          <TextFieldWithLabel
            label={
              <Stack direction="row" alignItems="center">
                <Tooltip title="The timeframe allocated to complete the initial home inventory">
                  <InfoRounded
                    color="secondary"
                    fontSize="small"
                    sx={{ fontSize: "1rem", margin: "0.2rem" }}
                  />
                </Tooltip>
                <Typography variant="subtitle2">
                  Complete inventory within days mentioned below
                </Typography>
              </Stack>
            }
            id="inventoryCompleteWithin"
            placeholder="Enter the timeframe allocated to complete an initial home inventory. Eg, 10."
            errorMsg={errors.inventoryCompleteWithin?.message}
            inputProps={{
              ...register("inventoryCompleteWithin", {
                required: "Inventory Complete within is required",
                pattern: {
                  value: /^\d+$/,
                  message:
                    "Inventory Complete within must be a valid days (e.g. 60)",
                },
              }),
            }}
          />
        </Stack>

        <AButton
          label="Associate"
          startIcon={<UpdateRounded fontSize="small" />}
          variant="outlined"
          type="submit"
          disabled={
            !isValid || Object.keys(errors).length > 0 || showLateFeeAlert
          }
        />

        <CustomSnackbar
          showSnackbar={showSnackbar}
          setShowSnackbar={setShowSnackbar}
          title="Changes saved."
        />
      </Stack>
    </form>
  );
}
