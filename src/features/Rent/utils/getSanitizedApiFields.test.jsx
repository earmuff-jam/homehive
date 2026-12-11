import { getSanitizedApiFields } from "./getSanitizedApiFields";
import { describe, expect, it } from "vitest";

describe("getSanitizedApiFields", () => {
  it("should remove null and undefined values", () => {
    const obj = {
      name: "John",
      email: null,
      phone: undefined,
      age: 25,
    };

    const result = getSanitizedApiFields(obj);

    expect(result).toEqual({
      name: "John",
      age: 25,
    });
  });

  it("should preserve valid falsy values", () => {
    const obj = {
      name: "",
      age: 0,
      isActive: false,
    };

    const result = getSanitizedApiFields(obj);

    expect(result).toEqual({
      name: "",
      age: 0,
      isActive: false,
    });
  });

  it("should return an empty object when given an empty object", () => {
    expect(getSanitizedApiFields({})).toEqual({});
  });

  it("should return an empty object when called without arguments", () => {
    expect(getSanitizedApiFields()).toEqual({});
  });

  it("should return the original fields when no values are null or undefined", () => {
    const obj = {
      name: "John",
      age: 25,
      isActive: true,
    };

    expect(getSanitizedApiFields(obj)).toEqual(obj);
  });
});
