import dayjs from "dayjs";

import { getUserDataFromGoogleAuth } from "./getUserDataFromGoogleAuth";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { authenticatorApp } from "src/config";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("firebase/auth", () => ({
  GoogleAuthProvider: vi.fn(),
  signInWithPopup: vi.fn(),
}));

vi.mock("src/config", () => ({
  authenticatorApp: {},
}));

vi.mock("dayjs", () => ({
  default: vi.fn(),
}));

describe("getUserDataFromGoogleAuth", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    dayjs.mockReturnValue({
      toISOString: vi.fn().mockReturnValue("2026-12-07T12:00:00.000Z"),
    });

    GoogleAuthProvider.mockReturnValue({ provider: "google" });
  });

  it("returns user details from Google authentication", async () => {
    const firebaseUser = {
      uid: "user-123",
      email: "test@example.com",
      photoURL: "https://example.com/photo.jpg",
      displayName: "Test User",
      providerData: [{ providerId: "google.com" }],
      metadata: {
        createdAt: "1704067200000",
      },
    };

    signInWithPopup.mockResolvedValue({
      user: firebaseUser,
    });

    const result = await getUserDataFromGoogleAuth();

    expect(GoogleAuthProvider).toHaveBeenCalledOnce();
    expect(signInWithPopup).toHaveBeenCalledWith(
      authenticatorApp,
      expect.anything(),
    );

    expect(result).toEqual({
      uid: "user-123",
      email: "test@example.com",
      googlePhotoURL: "https://example.com/photo.jpg",
      googleDisplayName: "Test User",
      provider: "google.com",
      googleAccountLinkedAt: "2026-12-07T12:00:00.000Z",
      googleLastLoginAt: "2026-12-07T12:00:00.000Z",
      createdOn: "2026-12-07T12:00:00.000Z",
      createdBy: "user-123",
    });

    expect(dayjs).toHaveBeenCalledWith();
    expect(dayjs).toHaveBeenCalledWith(1704067200000);
  });

  it("returns undefined provider when providerData is empty", async () => {
    signInWithPopup.mockResolvedValue({
      user: {
        uid: "user-123",
        email: "test@example.com",
        photoURL: null,
        displayName: null,
        providerData: [],
        metadata: {
          createdAt: "1704067200000",
        },
      },
    });

    const result = await getUserDataFromGoogleAuth();

    expect(result.provider).toBeUndefined();
  });

  it("throws when Google authentication fails", async () => {
    const error = new Error("Authentication failed");

    signInWithPopup.mockRejectedValue(error);

    await expect(getUserDataFromGoogleAuth()).rejects.toThrow(
      "Authentication failed",
    );
  });
});
