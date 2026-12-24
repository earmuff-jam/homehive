import React, { useEffect, useState } from "react";

import dayjs from "dayjs";

import {
  AutorenewOutlined,
  CalendarTodayRounded,
  DeleteRounded,
  LockRounded,
  PersonRounded,
  RestartAltRounded,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ConfirmationBox, {
  DefaultConfirmationBoxProps,
} from "common/ConfirmationBox";
import CustomSnackbar from "common/CustomSnackbar";
import { useSendEmailMutation } from "features/Api/externalIntegrationsApi";
import { useLazyGetRentsByPropertyIdWithFiltersQuery } from "features/Api/rentApi";
import { useRemoveTenantAssociationMutation } from "features/Api/tenantsApi";
import { EMAIL_SERVICE_NOTIFICATION_TYPE } from "features/Rent/constants";
import { useGetSelectedPropertyDetails } from "features/Rent/hooks/useGetSelectedPropertyDetails";
import { getAppendDisclaimer } from "features/Rent/utils/getAppendDisclaimer";
import { getEmailMessage } from "features/Rent/utils/getEmailMessage";
import { getSendEmailNotification } from "features/Rent/utils/getSendEmailNotification";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export default function Tenants({
  activeTenants = [],
  property,
  refetchGetProperty,
}) {
  const theme = useTheme();
  const user = getLoggedInUser();

  const [getRentsByPropertyId, { data: rentsByPropertyId }] =
    useLazyGetRentsByPropertyIdWithFiltersQuery();

  const [sendEmail] = useSendEmailMutation();
  const [
    removeTenant,
    {
      isLoading: isRemoveTenantLoading,
      isSuccess: isRemoveTenantSuccess,
      originalArgs: removeTenantOrginalArgs,
    },
  ] = useRemoveTenantAssociationMutation();

  const [showSnackbar, setShowSnackbar] = useState(false);
  const [showConfirmationBox, setShowConfirmationBox] = useState(
    DefaultConfirmationBoxProps,
  );

  const currentMonth = dayjs().format("MMMM");
  const { nextPaymentDueDate } = useGetSelectedPropertyDetails(
    property,
    activeTenants,
    rentsByPropertyId?.find((rent) => rent?.rentMonth === currentMonth),
  );

  const sortedByPrimaryStatus = (arr) => {
    return [...arr].sort((a, b) => b.isPrimary - a.isPrimary);
  };

  // TODO: handle auto renew -#394
  const isAutoRenewDue = false;

  const handleRemoveAssociatedTenant = (tenant) => {
    const updatedData = {
      tenantId: tenant?.id,
      propertyId: property?.id,
      removedPropertyName: property?.name, // used only for RTK query
      removedTenantEmail: tenant?.email, // used only for RTK query
      rentees: property?.rentees.filter((rentee) => rentee !== tenant.email),
      updatedBy: user?.uid,
      moveOutDate: dayjs().toISOString(),
      updatedOn: dayjs().toISOString(),
    };
    removeTenant(updatedData);
    setShowConfirmationBox(DefaultConfirmationBoxProps);
  };

  const gtSmallFormFactor = useMediaQuery(theme.breakpoints.up("sm"));

  useEffect(() => {
    if (property?.id) {
      getRentsByPropertyId({
        propertyId: property?.id,
        tenantEmails: property?.rentees,
        rentMonth: dayjs().format("MMMM"),
      });
    }
  }, [property?.id]);

  useEffect(() => {
    if (isRemoveTenantSuccess) {
      const emailMsgWithDisclaimer = getAppendDisclaimer(
        getEmailMessage(
          EMAIL_SERVICE_NOTIFICATION_TYPE.User.RemoveNotice,
          removeTenantOrginalArgs.removedPropertyName,
        ),
        user?.email,
      );

      getSendEmailNotification({
        to: removeTenantOrginalArgs.removedTenantEmail,
        subject: `${EMAIL_SERVICE_NOTIFICATION_TYPE.User.RemoveNotice} - ${removeTenantOrginalArgs.removedPropertyName}`,
        body: emailMsgWithDisclaimer,
        ccEmailIds: [user?.email],
        sendEmail,
      });

      setShowSnackbar(true);
      refetchGetProperty();
    }
  }, [isRemoveTenantLoading]);

  return (
    <Stack spacing={1} maxHeight="22rem" overflow="auto">
      {sortedByPrimaryStatus(activeTenants)?.map((tenant) => (
        <Stack key={tenant?.id}>
          <Card sx={{ width: "100%" }}>
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  marginBottom: 1,
                }}
              >
                {gtSmallFormFactor ? (
                  <Avatar
                    sx={{
                      bgcolor: "primary.main",
                      width: 48,
                      height: 48,
                    }}
                  >
                    {tenant.email.charAt(0).toUpperCase()}
                  </Avatar>
                ) : null}
                <Stack sx={{ marginLeft: 2, flex: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      gap: "0.2rem",
                    }}
                  >
                    <Typography variant="subtitle2" color="primary">
                      {tenant.email}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} alignItems="center">
                    {tenant?.isSoR && (
                      <Tooltip title="Single occupancy room rentee">
                        <LockRounded fontSize="small" color="warning" />
                      </Tooltip>
                    )}
                    {!tenant?.isSoR && (
                      <Tooltip title="Autorenew lease extension is on">
                        <AutorenewOutlined fontSize="small" color="info" />
                      </Tooltip>
                    )}
                    <Box>
                      <Chip
                        label={
                          tenant?.isPrimary
                            ? "Primary Renter"
                            : "Secondary Renter"
                        }
                        size="small"
                        color={tenant?.isPrimary ? "primary" : "background"}
                        sx={{
                          height: 24,
                          fontSize: "0.75rem",
                          fontWeight: 500,
                        }}
                      />
                    </Box>
                    <Box>
                      <Tooltip title="Next payment due date">
                        <Chip
                          label={nextPaymentDueDate}
                          size="small"
                          sx={{
                            height: 24,
                            fontSize: "0.75rem",
                            fontWeight: 500,
                          }}
                        />
                      </Tooltip>
                    </Box>
                  </Stack>
                </Stack>
                {isAutoRenewDue ? (
                  <Tooltip
                    title="Send auto
                renew lease extension"
                  >
                    <IconButton size="small">
                      <RestartAltRounded fontSize="small" color="info" />
                    </IconButton>
                  </Tooltip>
                ) : null}
                <Tooltip title="Remove tenant from property">
                  <IconButton
                    size="small"
                    onClick={() =>
                      setShowConfirmationBox({ value: true, updateKey: tenant })
                    }
                  >
                    <DeleteRounded fontSize="small" color="error" />
                  </IconButton>
                </Tooltip>
              </Box>
              <Paper
                elevation={0}
                sx={{
                  padding: 1,
                  bgcolor: "background.default",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    textAlign: "center",
                    justifyContent: "space-around",
                  }}
                  flexDirection={{ xs: "column", md: "row" }}
                >
                  {tenant?.isPrimary ? (
                    <Stack>
                      <Typography
                        variant="subtitle2"
                        sx={{ fontSize: "2rem" }}
                        color="textSecondary"
                      >
                        {(
                          Number(tenant?.rent || 0) +
                          Number(property?.additionalRent || 0)
                        ).toFixed(2)}
                      </Typography>
                      <Typography variant="subtitle2" color="textSecondary">
                        Monthly Rent
                      </Typography>
                    </Stack>
                  ) : null}
                  <Stack>
                    <Box>
                      <CalendarTodayRounded fontSize="small" />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      LEASE TERM
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      {tenant.term}
                    </Typography>
                  </Stack>
                  <Stack>
                    <Box>
                      <PersonRounded fontSize="small" />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      START DATE
                    </Typography>
                    <Typography variant="subtitle2" color="text.secondary">
                      {dayjs(tenant?.startDate).format("MMM DD, YYYY")}
                    </Typography>
                  </Stack>
                </Box>
              </Paper>
            </CardContent>
          </Card>
        </Stack>
      ))}

      <ConfirmationBox
        isOpen={showConfirmationBox.value}
        handleConfirm={() =>
          handleRemoveAssociatedTenant(showConfirmationBox.updateKey)
        }
        handleCancel={() => setShowConfirmationBox(DefaultConfirmationBoxProps)}
      />
      <CustomSnackbar
        showSnackbar={showSnackbar}
        setShowSnackbar={setShowSnackbar}
        title="Changes saved."
      />
    </Stack>
  );
}
