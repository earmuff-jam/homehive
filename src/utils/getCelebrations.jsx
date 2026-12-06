import confetti from "canvas-confetti";

export const getCelebrations = {
  commonConfetti: () => {
    confetti({
      particleCount: 150,
      spread: 100,
      colors: ["#4F46E5", "#22C55E", "#FACC15"],
      origin: { y: 0.6 },
    });
  },
  leaseSigned: () => {},
};
