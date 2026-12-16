import React from "react";

import { Card, CardContent, Skeleton, Stack, Typography } from "@mui/material";
import RowHeader from "common/RowHeader";
import { useGetSelectedPropertyDetails } from "features/Rent/hooks/useGetSelectedPropertyDetails";

export default function FinancialOverview({
  isTenantsLoading,
  property,
  tenants,
  dataTour,
}) {
  const { totalRent } = useGetSelectedPropertyDetails(property, tenants);

  return (
    <Card sx={{ marginBottom: 1 }} data-tour={dataTour}>
      <CardContent>
        <RowHeader
          title="Financial Overview"
          caption={`View financial details for ${property?.name}`}
          sxProps={{ textAlign: "left", color: "text.secondary" }}
        />
        {isTenantsLoading ? (
          <Skeleton height="5rem" />
        ) : (
          <Stack spacing={2}>
            <Stack direction={{ xs: "column", sm: "row" }}>
              <Stack textAlign="center" flexGrow={1}>
                <Typography
                  variant="subtitle2"
                  color="success"
                  sx={{ fontSize: "2rem" }}
                >
                  ${totalRent.toFixed(2)}
                  <Typography component="span" variant="caption">
                    {` USD / m`}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Monthly Revenue
                </Typography>
              </Stack>
              <Stack textAlign="center" flexGrow={1}>
                <Typography
                  variant="subtitle2"
                  color="success"
                  sx={{ fontSize: "2rem" }}
                >
                  ${(totalRent * 12).toFixed(2)}
                  <Typography component="span" variant="caption">
                    {` USD / yr`}
                  </Typography>
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  Projected Annual Revenue
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
