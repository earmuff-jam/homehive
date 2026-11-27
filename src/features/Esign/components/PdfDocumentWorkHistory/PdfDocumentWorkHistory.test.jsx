import React from "react";

import { useFormContext, useWatch } from "react-hook-form";

import PdfDocumentWorkHistory from "./PdfDocumentWorkHistory";
import { render, screen } from "@testing-library/react";
import { getTextDiffFromDocument } from "features/Esign/utils/getTextDiffFromDocument";
import { describe, expect, it, vi } from "vitest";

vi.mock("react-hook-form", () => ({
  useFormContext: vi.fn(),
  useWatch: vi.fn(),
}));

vi.mock("features/Esign/utils/getTextDiffFromDocument", () => ({
  getTextDiffFromDocument: vi.fn(),
}));

vi.mock("features/Esign/components/ViewPlacedFields/ViewPlacedFields", () => ({
  default: () => <div>Placed Fields</div>,
}));

describe("PdfDocumentWorkHistory", () => {
  it("renders the empty state when there are no changes", () => {
    useFormContext.mockReturnValue({
      control: {},
      getValues: vi.fn(() => []),
    });

    useWatch.mockReturnValue([]);
    getTextDiffFromDocument.mockReturnValue([]);

    render(<PdfDocumentWorkHistory />);

    expect(screen.getByText("Work History")).toBeInTheDocument();
    expect(
      screen.getByText("Edit document for work history"),
    ).toBeInTheDocument();
  });

  it("renders document changes", () => {
    useFormContext.mockReturnValue({
      control: {},
      getValues: vi.fn(() => []),
    });

    useWatch.mockReturnValue([]);
    getTextDiffFromDocument.mockReturnValue([
      {
        name: "field-1",
        type: "text",
        oldValue: "Original",
        newValue: "Updated",
      },
    ]);

    render(<PdfDocumentWorkHistory />);

    expect(
      screen.getByText("Edited field of type text from Original to Updated."),
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Edit document for work history"),
    ).not.toBeInTheDocument();
  });

  it("renders placed signature fields when provided", () => {
    useFormContext.mockReturnValue({
      control: {},
      getValues: vi.fn(() => []),
    });

    useWatch.mockReturnValue([]);
    getTextDiffFromDocument.mockReturnValue([]);

    render(<PdfDocumentWorkHistory signatureBoxes={[{ id: "signature-1" }]} />);

    expect(screen.getByText("Placed Fields")).toBeInTheDocument();
  });
});
