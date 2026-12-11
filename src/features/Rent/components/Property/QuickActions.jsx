import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import dayjs from "dayjs";

import { HighlightOff } from "@mui/icons-material";
import {
  Alert,
  Box,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Tooltip,
} from "@mui/material";
import AButton from "common/AButton";
import AIconButton from "common/AIconButton";
import CustomSnackbar from "common/CustomSnackbar";
import RowHeader from "common/RowHeader";
import {
  useLazyGetBadgeValidationByBadgeKeysQuery,
  useUpdateUserByUidMutation,
} from "features/Api/firebaseUserApi";
import { useGetMaintenanceRecordsQuery } from "features/Api/maintenanceApi";
import { useUpdatePropertyByIdMutation } from "features/Api/propertiesApi";
import { useGetRentsByPropertyIdQuery } from "features/Api/rentApi";
import AddProperty from "features/Rent/components/AddProperty/AddProperty";
import AddMaintenanceDetails from "features/Rent/components/Maintenance/AddMaintenanceDetails";
import AddRentRecords from "features/Rent/components/RentPayment/AddRentRecords";
import {
  AddMaintenanceRecordTextString,
  AddPropertyTextString,
  AddRentRecordsTextString,
} from "features/Rent/constants";
import { useCalculateMaintenanceDetails } from "features/Rent/hooks/useCalculateMaintenanceDetails";
import { SettingsRouteUri } from "src/constants";
import { getLoggedInUser } from "src/utils/getLoggedInUser";
import { getSanitizedApiFields } from "features/Rent/utils/getSanitizedApiFields";

const defaultDialog = {
  title: "",
  type: "",
  display: false,
};

export default function QuickActions({ property }) {
  const navigate = useNavigate();
  const user = getLoggedInUser();

  const { data: rentList = [] } = useGetRentsByPropertyIdQuery(
    { propertyId: property?.id, currentUserEmail: user?.email },
    {
      skip: !property?.id,
    },
  );

  const {
    data: maintenanceRecords = [],
    isFetching: isMaintenanceRecordsFetching,
  } = useGetMaintenanceRecordsQuery(
    { propertyId: property?.id },
    { skip: !property?.id },
  );

  const [
    updateProperty,
    { isSuccess: isUpdatePropertySuccess, isLoading: isUpdatePropertyLoading },
  ] = useUpdatePropertyByIdMutation();

  const [updateUser] = useUpdateUserByUidMutation();

  const [
    validateBadge,
    {
      data: badgeExists = false,
      isFetching: isValidateBadgeLoading,
      isSuccess: isValidateBadgeSuccess,
      originalArgs: validateBadgeOriginalArgs,
    },
  ] = useLazyGetBadgeValidationByBadgeKeysQuery();

  const { isRecentRecord: isRecentMaintenanceRecord } =
    useCalculateMaintenanceDetails(
      maintenanceRecords,
      isMaintenanceRecordsFetching,
    );

  const {
    register,
    control,
    watch,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    mode: "onChange",
    defaultValues: {
      name: "",
      address: "",
      county: "",
      city: "",
      state: "",
      zipcode: "",
      units: 0,
      bathrooms: 0,
      sqFt: 100,
      note: "",
      emergencyContactNumber: "",
      isTenantCleaningYard: true,
      isSmoking: false,
      isOwnerCoveredUtilities: false,
      ownerCoveredUtilities: "",
      rent: 0,
      additionalRent: 0,
      rentIncrement: 100,
      securityDeposit: 0,
      allowedVehicleCounts: 0,
      paymentID: "",
      specialProvisions: "",
      isHoa: false,
      hoaDetails: "",
      isBrokerManaged: false,
      brokerName: "",
      brokerAddress: "",
      isManagerManaged: false,
      managerName: "",
      managerPhone: "",
      managerAddress: "",
    },
  });

  const [dialog, setDialog] = useState(defaultDialog);
  const [showSnackbar, setShowSnackbar] = useState(false);

  const closeDialog = () => {
    setDialog(defaultDialog);
    reset();
  };

  const onSubmit = (data) => {
    const result = {
      ...data,
      id: property?.id,
      createdBy: user?.uid,
      createdOn: dayjs().toISOString(),
      updatedBy: user?.uid,
      updatedOn: dayjs().toISOString(),
    };

    const sanitizedPayload = getSanitizedApiFields(result);
    updateProperty(sanitizedPayload);
  };

  const isPropertyWithinHOA = watch("isHoa");
  const isBrokerManaged = watch("isBrokerManaged");
  const isManagerManaged = watch("isManagerManaged");
  const isOwnerCoveredUtilities = watch("isOwnerCoveredUtilities");

  const sevenDaysAgo = dayjs().subtract(7, "day");
  const recentRentPaymentAttempt = rentList.some(
    (rent) =>
      !rent.customEventType && dayjs(rent.updatedOn).isAfter(sevenDaysAgo),
  );

  useEffect(() => {
    if (isUpdatePropertySuccess) {
      closeDialog();
      setShowSnackbar(true);
    }
  }, [isUpdatePropertyLoading]);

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

  useEffect(() => {
    if (property?.id) {
      reset({
        name: property?.name || "",
        address: property?.address || "",
        city: property?.city || "",
        state: property?.state || "",
        county: property?.county || "",
        zipcode: property?.zipcode || "",
        units: property?.units || 0,
        bathrooms: property?.bathrooms || 0,
        rent: property?.rent || 0,
        additionalRent: property?.additionalRent || 0,
        note: property?.note || "",
        sqFt: property?.sqFt || 0,
        rentIncrement: property?.rentIncrement || 0,
        emergencyContactNumber: property?.emergencyContactNumber,
        isTenantCleaningYard: property?.isTenantCleaningYard,
        isSmoking: property?.isSmoking,
        isOwnerCoveredUtilities: property?.isOwnerCoveredUtilities,
        ownerCoveredUtilities: property?.ownerCoveredUtilities,
        securityDeposit: property?.securityDeposit,
        allowedVehicleCounts: property?.allowedVehicleCounts,
        paymentID: property?.paymentID,
        specialProvisions: property?.specialProvisions,
        isHoa: property?.isHoa,
        hoaDetails: property?.hoaDetails,
        isBrokerManaged: property?.isBrokerManaged,
        brokerName: property?.brokerName,
        brokerAddress: property?.brokerAddress,
        isManagerManaged: property?.isManagerManaged,
        managerName: property?.managerName,
        managerPhone: property?.managerPhone,
        managerAddress: property?.managerAddress,
      });
    }
  }, [property, reset]);

  return (
    <Card data-tour="property-5">
      <CardContent>
        <RowHeader
          title="Quick Actions"
          sxProps={{
            textAlign: "left",
            variant: "subtitle2",
            fontWeight: "bold",
          }}
        />
        <Stack spacing={1} sx={{ paddingTop: 1 }}>
          <Tooltip
            title={
              property?.rentees?.length > 0 &&
              "Editing a property is disabled when tenants are present"
            }
          >
            <span>
              <AButton
                variant="outlined"
                fullWidth
                disabled={property?.rentees?.length > 0}
                onClick={() =>
                  setDialog({
                    title: "Edit property",
                    type: AddPropertyTextString,
                    display: true,
                  })
                }
                label="Edit Property"
              />
            </span>
          </Tooltip>
          <AButton
            variant="outlined"
            fullWidth
            onClick={() => navigate(`${SettingsRouteUri}?tabIdx=2`)}
            label="View Stripe Payment History"
          />
          <AButton
            variant="outlined"
            fullWidth
            label="Add Maintenance Request"
            onClick={() =>
              setDialog({
                title: "Add maintenance record",
                type: AddMaintenanceRecordTextString,
                display: true,
              })
            }
          />
          <AButton
            variant="outlined"
            fullWidth
            label="Record Rent Payment"
            onClick={() =>
              setDialog({
                title: "Update rent records manually",
                type: AddRentRecordsTextString,
                display: true,
              })
            }
          />
          <Dialog
            open={dialog.display}
            keepMounted
            fullWidth
            maxWidth="lg"
            aria-describedby="alert-dialog-slide-description"
          >
            <DialogTitle>
              {dialog.type === AddPropertyTextString && (
                <Stack direction="row" justifyContent="space-between">
                  <RowHeader
                    title="Edit property"
                    caption={`Edit property details for ${property?.name}`}
                    sxProps={{
                      textAlign: "left",
                    }}
                  />
                  <Box>
                    <AButton
                      label="Edit Property"
                      variant="outlined"
                      onClick={handleSubmit(onSubmit)}
                      disabled={!isValid || isUpdatePropertyLoading}
                    />
                  </Box>
                </Stack>
              )}
              {dialog.type === AddRentRecordsTextString && (
                <Stack spacing={1}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <RowHeader
                      title="Add rent records"
                      caption="Editing an existing row is prohibited. Confirm rent validity before submission."
                      sxProps={{
                        textAlign: "left",
                      }}
                    />
                    <AIconButton
                      size="small"
                      color="error"
                      variant="outlined"
                      ariaLabel="Close"
                      onClick={closeDialog}
                      label={<HighlightOff />}
                    />
                  </Stack>
                  {recentRentPaymentAttempt ? (
                    <Alert variant="filled" severity="error">
                      A recent attempt at rent payment was detected. Some bank
                      accounts may take couple of days for processing. Are you
                      sure you want to proceed?
                    </Alert>
                  ) : null}
                </Stack>
              )}
              {dialog.type === AddMaintenanceRecordTextString && (
                <Stack spacing={1}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <RowHeader
                      title="Add maintenance request"
                      caption={`Add maintenance request for ${property?.name}`}
                      sxProps={{
                        textAlign: "left",
                      }}
                    />
                    <AIconButton
                      size="small"
                      color="error"
                      variant="outlined"
                      ariaLabel="Close"
                      onClick={closeDialog}
                      label={<HighlightOff />}
                    />
                  </Stack>
                  {isRecentMaintenanceRecord ? (
                    <Alert variant="filled" severity="error">
                      A maintenance request was recently submitted. Are you sure
                      you want to proceed?
                    </Alert>
                  ) : null}
                </Stack>
              )}
            </DialogTitle>
            <DialogContent>
              {dialog.type === AddPropertyTextString && (
                <AddProperty
                  isEditing
                  register={register}
                  control={control}
                  errors={errors}
                  isManagerManaged={isManagerManaged}
                  isBrokerManaged={isBrokerManaged}
                  isOwnerCoveredUtilities={isOwnerCoveredUtilities}
                  isPropertyWithinHOA={isPropertyWithinHOA}
                  onSubmit={handleSubmit(onSubmit)}
                  isDisabled={!isValid || isUpdatePropertyLoading}
                />
              )}
              {dialog.type === AddRentRecordsTextString && (
                <AddRentRecords
                  property={property}
                  closeDialog={closeDialog}
                  validateBadge={validateBadge}
                  setShowSnackbar={setShowSnackbar}
                />
              )}
              {dialog.type === AddMaintenanceRecordTextString && (
                <AddMaintenanceDetails
                  property={property}
                  closeDialog={closeDialog}
                  validateBadge={validateBadge}
                  setShowSnackbar={setShowSnackbar}
                />
              )}
            </DialogContent>
          </Dialog>

          <CustomSnackbar
            showSnackbar={showSnackbar}
            setShowSnackbar={setShowSnackbar}
            title="Changes saved."
          />
        </Stack>
      </CardContent>
    </Card>
  );
}
