import { getIsFirebaseConfigOptionsValid } from "./getIsFirebaseConfigOptionsValid";
import { describe, expect, it } from "vitest";

describe("getIsFirebaseConfigOptionsValid", () => {
  const validOptions = {
    apiKey: "test-api-key",
    authDomain: "test.firebaseapp.com",
    projectId: "test-project",
  };

  it("returns true for valid Firebase config options", () => {
    expect(getIsFirebaseConfigOptionsValid({ options: validOptions })).toBe(
      true,
    );
  });

  it("returns false when options are undefined", () => {
    expect(getIsFirebaseConfigOptionsValid({ options: undefined })).toBeFalsy();
  });

  it("returns false when an option is empty", () => {
    expect(
      getIsFirebaseConfigOptionsValid({
        options: { ...validOptions, apiKey: "" },
      }),
    ).toBe(false);
  });

  it("returns false when apiKey is not a string", () => {
    expect(
      getIsFirebaseConfigOptionsValid({
        options: { ...validOptions, apiKey: 123 },
      }),
    ).toBe(false);
  });

  it("returns false when authDomain is not a string", () => {
    expect(
      getIsFirebaseConfigOptionsValid({
        options: { ...validOptions, authDomain: 123 },
      }),
    ).toBe(false);
  });

  it("returns false when projectId is not a string", () => {
    expect(
      getIsFirebaseConfigOptionsValid({
        options: { ...validOptions, projectId: 123 },
      }),
    ).toBe(false);
  });
});
