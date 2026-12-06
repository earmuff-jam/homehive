import React from "react";

import { useLocation } from "react-router-dom";

import { ErrorOutlineRounded } from "@mui/icons-material";
import { Alert, Button, Stack, Typography } from "@mui/material";
import { useUpdateUserByUidMutation } from "features/Api/firebaseUserApi";
import { Role } from "src/constants";
import { getIsBasePlanUser } from "src/utils/getIsBasePlanUser";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

export default function Banner() {
  const user = getLoggedInUser();

  const location = useLocation();
  const currentPath = location?.pathname;

  const [updateUser] = useUpdateUserByUidMutation();

  // setup 7 days stripe trial & provides property owner role
  const handleConfirmAccountCreation = () => {
    updateUser({
      uid: user?.uid,
      newData: {
        role: Role.Owner,
      },
    });
  };

  if (getIsBasePlanUser(currentPath))
    return (
      <Alert
        icon={<ErrorOutlineRounded fontSize="small" />}
        severity="error"
        action={
          <Button
            size="small"
            variant="outlined"
            color="error"
            onClick={handleConfirmAccountCreation}
          >
            Accept
          </Button>
        }
      >
        <Stack direction="row" alignItems="center">
          <Typography variant="body2">
            We’ll log you out so you can sign back in and confirm your account.
          </Typography>
        </Stack>
      </Alert>
    );
  return null;
}
