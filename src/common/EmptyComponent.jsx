import React from "react";

import { Stack, Typography } from "@mui/material";

export default function EmptyComponent({
  title = "Sorry, no matching records found.",
  direction = "column",
  caption,
  sxProps,
  children,
}) {
  return (
    <Stack
      direction={direction}
      textAlign="center"
      padding="2rem 0rem"
      {...sxProps}
    >
      <Typography fontStyle="italic" {...sxProps}>
        {title}
      </Typography>
      <Stack>
        <Typography variant="caption">
          {caption}
          {children}
        </Typography>
      </Stack>
    </Stack>
  );
}
