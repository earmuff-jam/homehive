import React from "react";

import { useFormContext, useWatch } from "react-hook-form";

import { Box, Divider, Stack, Typography } from "@mui/material";
import EmptyComponent from "common/EmptyComponent";
import ViewPlacedFields from "features/Esign/components/ViewPlacedFields/ViewPlacedFields";
import { getTextDiffFromDocument } from "features/Esign/utils/getTextDiffFromDocument";

const PdfDocumentWorkHistory = ({ removeBox, signatureBoxes = [] }) => {
  const { control, getValues } = useFormContext();

  const updatedPdfFormFieldValues = getValues("pdfForm");
  const originalPdfFormFieldValues =
    useWatch({
      control: control,
      name: "pdfForm",
    }) || [];

  const changes = getTextDiffFromDocument(
    originalPdfFormFieldValues,
    updatedPdfFormFieldValues,
  );

  return (
    <Box
      sx={{
        top: 100,
        padding: 1,
        flex: 1,
        position: "sticky",
        alignSelf: "flex-start",
        height: "800px",
        overflowY: "auto",
      }}
    >
      <Divider>
        <Typography variant="body2" color="textSecondary" gutterBottom>
          Work History
        </Typography>
      </Divider>
      {changes?.length <= 0 && (
        <EmptyComponent caption="Edit document for work history" />
      )}
      <Stack spacing={1}>
        {changes?.map((change) => (
          <Typography variant="caption" fontStyle="italic" key={change.name}>
            Edited field of type&nbsp;{change?.type}&nbsp;from&nbsp;
            {change?.oldValue}&nbsp;to&nbsp;{change?.newValue}.
          </Typography>
        ))}
      </Stack>

      {signatureBoxes.length > 0 && (
        <ViewPlacedFields
          removeBox={removeBox}
          signatureBoxes={signatureBoxes}
        />
      )}
    </Box>
  );
};

export default PdfDocumentWorkHistory;
