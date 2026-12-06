import { getTourKey } from "features/Layout/utils/getTourKey";
import { describe, expect, it } from "vitest";

describe("getTourKey tests", () => {
  describe("validate getTourKey function behavior", () => {
    it("returns dynamic mapping when currentUri matches /rent/property/:id pattern", () => {
      const currentUri = "/rent/property/dc7cca7d-dd4e-448c-ac4b-d2e853b749d8";
      const result = getTourKey(currentUri, "property");
      expect(result).toBe("/rent/property/:id");
    });

    it("returns original uri when path starts with expectedStrValue but no id", () => {
      const currentUri = "/property"; // no /id part
      const result = getTourKey(currentUri, "property");
      expect(result).toBe("/property");
    });

    it("returns original uri when path does not include expectedStrValue", () => {
      const currentUri = "/tenant/123";
      const result = getTourKey(currentUri, "property");
      expect(result).toBe("/tenant/123");
    });

    it("returns dynamic mapping only if expectedStrValue is in correct segment", () => {
      const currentUri = "/invoice/view";
      const result = getTourKey(currentUri, "property");
      expect(result).toBe("/invoice/view");

      const updatedCurrentUri =
        "/rent/property/dc7cca7d-dd4e-448c-ac4b-d2e853b749d8";
      const updatedResult = getTourKey(updatedCurrentUri, "property");
      expect(updatedResult).toBe("/rent/property/:id");
    });

    it("handles unexpected empty currentUri gracefully", () => {
      const result = getTourKey("", "property");
      expect(result).toBe("");
    });

    it("handles non-matching expectedStrValue", () => {
      const currentUri = "/property/dc7cca7d-dd4e-448c-ac4b-d2e853b749d8";
      const result = getTourKey(currentUri, "tenant");
      expect(result).toBe(currentUri);
    });
  });
});
