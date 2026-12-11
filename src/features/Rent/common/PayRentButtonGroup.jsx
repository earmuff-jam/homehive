import React, { useRef, useState } from "react";

import { ArrowDropDownCircleRounded } from "@mui/icons-material";
import {
  Button,
  ButtonGroup,
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
} from "@mui/material";
import AButton from "common/AButton";
import { useGetUserDataByIdQuery } from "features/Api/firebaseUserApi";
import { PAYMENT_TYPE, STRIPE_PAYMENT_VALUE } from "features/Rent/constants";
import { getLoggedInUser } from "src/utils/getLoggedInUser";

const PayRentButtonGroup = ({
  isStripeStatusLoading,
  isStripeValid,
  isCashAppValid,
  handleStripeClick,
  handleCashAppClick,
  isRentPaymentSuccessForCurrentMonth,
}) => {
  const user = getLoggedInUser();

  const { data: userDetails } = useGetUserDataByIdQuery(user?.uid, {
    skip: !user?.uid,
  });

  const preferredOption = Object.values(PAYMENT_TYPE)?.find(
    (opt) => opt?.value === userDetails?.preferredMethodOfRentPayment,
  );

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(
    preferredOption || Object.values(PAYMENT_TYPE)[0],
  );

  const handleMenuItemClick = (option) => {
    const selectedOption = Object.values(PAYMENT_TYPE)?.find(
      (opt) => opt.value === option,
    );
    setSelectedOption(selectedOption);
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  const isStripePaymentSelected =
    selectedOption?.value === STRIPE_PAYMENT_VALUE;

  return (
    <>
      <ButtonGroup
        variant="contained"
        ref={anchorRef}
        aria-label="Button group with a nested menu"
        disabled={isRentPaymentSuccessForCurrentMonth}
      >
        <AButton
          fullWidth
          label={selectedOption?.label}
          disabled={isStripePaymentSelected ? !isStripeValid : !isCashAppValid}
          loading={isStripePaymentSelected ? isStripeStatusLoading : false}
          onClick={
            isStripePaymentSelected ? handleStripeClick : handleCashAppClick
          }
        />
        <Button
          size="small"
          aria-controls={open ? "split-button-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-label="select merge strategy"
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          <ArrowDropDownCircleRounded fontSize="small" />
        </Button>
      </ButtonGroup>
      <Popper
        sx={{
          zIndex: 1,
          minWidth: 320,
          opacity: 1,
        }}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === "bottom" ? "center top" : "center bottom",
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="split-button-menu" autoFocusItem>
                  {Object.values(PAYMENT_TYPE)?.map((option) => (
                    <MenuItem
                      key={option?.id}
                      selected={selectedOption?.value === option?.value}
                      onClick={() => handleMenuItemClick(option?.value)}
                    >
                      {option?.buttonLabel}
                    </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
};

export default PayRentButtonGroup;
