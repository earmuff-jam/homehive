import { getCelebrations } from "./getCelebrations";
import confetti from "canvas-confetti";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("canvas-confetti", () => ({
  default: vi.fn(),
}));

describe("getCelebrations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("commonConfetti", () => {
    it("triggers confetti with the expected configuration", () => {
      getCelebrations.commonConfetti();

      expect(confetti).toHaveBeenCalledOnce();
      expect(confetti).toHaveBeenCalledWith({
        particleCount: 150,
        spread: 100,
        colors: ["#4F46E5", "#22C55E", "#FACC15"],
        origin: { y: 0.6 },
      });
    });
  });

  describe("leaseSigned", () => {
    it("does not trigger confetti", () => {
      getCelebrations.leaseSigned();

      expect(confetti).not.toHaveBeenCalled();
    });
  });
});
