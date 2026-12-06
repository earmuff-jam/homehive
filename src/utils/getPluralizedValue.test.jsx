import { getPluralizedValue } from "./getPluralizedValue";
import { describe, expect, it } from "vitest";

describe("getPluralizedValue", () => {
  it("returns the singular word when array length is 1", () => {
    expect(getPluralizedValue(1, "property")).toBe("property");
  });

  it("returns the singular word when array length is 0", () => {
    expect(getPluralizedValue(0, "property")).toBe("property");
  });

  it("converts words ending in 'y' to 'ies'", () => {
    expect(getPluralizedValue(2, "property")).toBe("properties");
  });

  it("appends 's' to words not ending in 'y'", () => {
    expect(getPluralizedValue(2, "property")).toBe("properties");
    expect(getPluralizedValue(3, "tenant")).toBe("tenants");
  });

  it("handles larger array lengths", () => {
    expect(getPluralizedValue(10, "invoice")).toBe("invoices");
  });
});
