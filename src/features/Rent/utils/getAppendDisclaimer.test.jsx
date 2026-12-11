import { getAppendDisclaimer } from "./getAppendDisclaimer";
import { describe, expect, it, vi } from "vitest";

describe("getAppendDisclaimer", () => {
  it("should append disclaimer to the parent string", () => {
    const parent = "Hello, this is a test email.";
    const senderEmailAddress = "test@example.com";

    const result = getAppendDisclaimer(parent, senderEmailAddress);

    expect(result).toContain(parent);
    expect(result).toContain(senderEmailAddress);
    expect(result).toContain(
      "Please do not reply to this email as this is an auto generated email.",
    );
  });

  it("should return parent when it is not a string", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});

    const parent = null;

    const result = getAppendDisclaimer(parent, "test@example.com");

    expect(result).toBe(parent);
    expect(debugSpy).toHaveBeenCalledWith(
      "Invalid parameter passed, Skipping disclaimer message...",
    );

    debugSpy.mockRestore();
  });
});
