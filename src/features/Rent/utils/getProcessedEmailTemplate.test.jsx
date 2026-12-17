import { getProcessedEmailTemplate } from "./getProcessedEmailTemplate";
import { getAppendDisclaimer } from "features/Rent/utils/getAppendDisclaimer";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("features/Rent/utils/getAppendDisclaimer", () => ({
  getAppendDisclaimer: vi.fn(),
}));

describe("getProcessedEmailTemplate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("replaces template variables", () => {
    const result = getProcessedEmailTemplate(
      "Hello {{name}}, your rent is {{amount}}.",
      { name: "John", amount: 1200 },
    );

    expect(result).toBe("Hello John, your rent is 1200.");
  });

  it("replaces missing or falsy variable values with empty strings", () => {
    const result = getProcessedEmailTemplate(
      "Hello {{name}}, {{message}}",
      { name: "", message: null },
    );

    expect(result).toBe("Hello , ");
  });

  it("returns an empty string when template is not a string", () => {
    const consoleDebug = vi
      .spyOn(console, "debug")
      .mockImplementation(() => {});

    expect(getProcessedEmailTemplate(null, {})).toBe("");

    expect(consoleDebug).toHaveBeenCalled();
    consoleDebug.mockRestore();
  });

  it("calls getAppendDisclaimer when userEmail is provided", () => {
    getProcessedEmailTemplate(
      "Hello {{name}}",
      { name: "John" },
      "john@example.com",
    );

    expect(getAppendDisclaimer).toHaveBeenCalledWith(
      "Hello John",
      "john@example.com",
    );
  });

  it("does not call getAppendDisclaimer when userEmail is empty", () => {
    getProcessedEmailTemplate("Hello {{name}}", { name: "John" });

    expect(getAppendDisclaimer).not.toHaveBeenCalled();
  });
});