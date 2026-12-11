import secureLocalStorage from "react-secure-storage";

import { getLoggedInUser } from "./getLoggedInUser";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("react-secure-storage", () => ({
  default: {
    getItem: vi.fn(),
  },
}));

describe("getLoggedInUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the logged-in user from secure local storage", () => {
    const user = {
      id: "user-123",
      email: "test@example.com",
      role: "ADMIN",
    };

    vi.mocked(secureLocalStorage.getItem).mockReturnValue(user);

    const result = getLoggedInUser();

    expect(secureLocalStorage.getItem).toHaveBeenCalledOnce();
    expect(secureLocalStorage.getItem).toHaveBeenCalledWith("user");
    expect(result).toEqual(user);
  });

  it("returns null when no logged-in user exists", () => {
    vi.mocked(secureLocalStorage.getItem).mockReturnValue(null);

    expect(getLoggedInUser()).toBeNull();
  });
});
