import { getTextDiffFromDocument } from "./getTextDiffFromDocument";
import { describe, expect, it } from "vitest";

describe("getTextDiffFromDocument", () => {
  it("returns fields whose values have changed", () => {
    const originalFields = [
      { name: "field-1", type: "text", value: "Original" },
      { name: "field-2", type: "text", value: "Unchanged" },
    ];

    const currentFields = [
      { name: "field-1", type: "text", value: "Updated" },
      { name: "field-2", type: "text", value: "Unchanged" },
    ];

    expect(getTextDiffFromDocument(originalFields, currentFields)).toEqual([
      {
        name: "field-1",
        type: "text",
        oldValue: "Original",
        newValue: "Updated",
      },
    ]);
  });

  it("returns an empty array when no values have changed", () => {
    const fields = [{ name: "field-1", type: "text", value: "Same" }];

    expect(getTextDiffFromDocument(fields, fields)).toEqual([]);
  });

  it("ignores fields that do not exist in the original fields", () => {
    const originalFields = [];

    const currentFields = [
      { name: "field-1", type: "text", value: "New field" },
    ];

    expect(getTextDiffFromDocument(originalFields, currentFields)).toEqual([]);
  });

  it("uses BLANK when the original value is empty", () => {
    const originalFields = [{ name: "field-1", type: "text", value: "" }];

    const currentFields = [{ name: "field-1", type: "text", value: "Updated" }];

    expect(getTextDiffFromDocument(originalFields, currentFields)).toEqual([
      {
        name: "field-1",
        type: "text",
        oldValue: "BLANK",
        newValue: "Updated",
      },
    ]);
  });

  it("uses BLANK when the current value is empty", () => {
    const originalFields = [
      { name: "field-1", type: "text", value: "Original" },
    ];

    const currentFields = [{ name: "field-1", type: "text", value: "" }];

    expect(getTextDiffFromDocument(originalFields, currentFields)).toEqual([
      {
        name: "field-1",
        type: "text",
        oldValue: "Original",
        newValue: "BLANK",
      },
    ]);
  });

  it("defaults to empty arrays when arguments are omitted", () => {
    expect(getTextDiffFromDocument()).toEqual([]);
  });
});
