import React from "react";

import { Box, Stack, Typography } from "@mui/material";
import { getPluralizedValue } from "src/utils/getPluralizedValue";

const PortfolioHealthBlock = ({ data, label = "" }) => {
  return (
    <Box
      sx={{
        paddingX: 4,
        paddingY: 2,
        bgcolor: "background.default",
        textAlign: "center",
        borderRadius: 0.8,
      }}
    >
      <Typography fontSize="2rem" color="primary" fontWeight="light">
        {data}
      </Typography>
      <Typography variant="caption">{label}</Typography>
    </Box>
  );
};

const PortfolioHealth = ({ portfolioHealth }) => {
  return (
    <Stack
      spacing={2}
      justifyContent="center"
      direction={{ sm: "row", xs: "column" }}
    >
      <PortfolioHealthBlock
        data={portfolioHealth?.totalProperties || 0}
        label={`Total ${getPluralizedValue(portfolioHealth?.totalProperties, "property")}`}
      />
      <PortfolioHealthBlock
        data={portfolioHealth?.vacantProperties || 0}
        label={`Vacant ${getPluralizedValue(portfolioHealth?.vacantProperties, "property")}`}
      />
    </Stack>
  );
};

export default PortfolioHealth;
