import { getFormattedEmailMsg } from "features/Rent/utils/getFormattedEmailMsg";
import { afterEach, describe, expect, it, vi } from "vitest";

describe("Test utility functions", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("test getFormattedEmailMsg function", () => {
    it("removes HTML tags and returns plain text", () => {
      const html = "<p>Hello <strong>World</strong></p>";

      const result = getFormattedEmailMsg(html);

      expect(result).toBe("Hello World");
    });

    it("handles nested HTML elements", () => {
      const html = "<div><span>Line 1</span><br /><span>Line 2</span></div>";

      const result = getFormattedEmailMsg(html);

      expect(result).toBe("Line 1Line 2");
    });

    it("returns empty string for empty input", () => {
      const result = getFormattedEmailMsg("");

      expect(result).toBe("");
    });
  });
});
