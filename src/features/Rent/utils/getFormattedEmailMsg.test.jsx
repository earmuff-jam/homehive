import { getFormattedEmailMsg } from "./getFormattedEmailMsg";
import { describe, expect, it } from "vitest";

describe("getFormattedEmailMsg", () => {
  it("should remove HTML tags and return plain text", () => {
    const htmlDocument = "<p>Hello there</p><b>Welcome!</b>";

    const result = getFormattedEmailMsg(htmlDocument);

    expect(result).toBe("Hello thereWelcome!");
  });

  it("should preserve text inside nested HTML elements", () => {
    const htmlDocument = "<div><p>Hello <b>there</b></p></div>";

    const result = getFormattedEmailMsg(htmlDocument);

    expect(result).toBe("Hello there");
  });

  it("should return an empty string for empty HTML", () => {
    expect(getFormattedEmailMsg("")).toBe("");
  });

  it("should return plain text when no HTML tags are present", () => {
    const htmlDocument = "Hello there!";

    expect(getFormattedEmailMsg(htmlDocument)).toBe("Hello there!");
  });

  it("should decode HTML entities", () => {
    const htmlDocument = "<p>Hello &amp; welcome</p>";

    expect(getFormattedEmailMsg(htmlDocument)).toBe("Hello & welcome");
  });
});
