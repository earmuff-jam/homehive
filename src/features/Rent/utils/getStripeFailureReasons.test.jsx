import {
  STRIPE_FAILURE_REASONS,
  getStripeFailureReasons,
} from "./getStripeFailureReasons";
import { describe, expect, it } from "vitest";

describe("getStripeFailureReasons", () => {
  it("returns missing business details when details are not submitted", () => {
    const result = getStripeFailureReasons({
      details_submitted: false,
      charges_enabled: true,
      payouts_enabled: true,
    });

    expect(result).toEqual([STRIPE_FAILURE_REASONS.MISSING_BUSINESS_DETAILS]);
  });

  it("returns missing identity verification", () => {
    const result = getStripeFailureReasons({
      details_submitted: true,
      charges_enabled: false,
      payouts_enabled: false,
      requirements: {
        pending_verification: ["individual.id_number"],
      },
    });

    expect(result).toContain(STRIPE_FAILURE_REASONS.MISSING_ID_VERIFICATION);
  });

  it("returns missing bank account", () => {
    const result = getStripeFailureReasons({
      details_submitted: true,
      charges_enabled: false,
      payouts_enabled: true,
      requirements: {
        currently_due: ["external_account"],
      },
    });

    expect(result).toContain(STRIPE_FAILURE_REASONS.MISSING_BANK_ACCOUNT);
  });

  it("returns unaccepted terms of service", () => {
    const result = getStripeFailureReasons({
      details_submitted: true,
      charges_enabled: false,
      payouts_enabled: false,
      requirements: {
        past_due: ["tos_acceptance.date"],
      },
    });

    expect(result).toContain(STRIPE_FAILURE_REASONS.UNACCEPTED_TOS);
  });

  it("returns pending review when there are no outstanding requirements", () => {
    const result = getStripeFailureReasons({
      details_submitted: true,
      charges_enabled: false,
      payouts_enabled: false,
      requirements: {},
    });

    expect(result).toEqual([STRIPE_FAILURE_REASONS.PENDING_STRIPE_REVIEW]);
  });

  it("returns generic incomplete setup when no specific reason matches", () => {
    const result = getStripeFailureReasons({
      details_submitted: true,
      charges_enabled: false,
      payouts_enabled: false,
      requirements: {
        currently_due: ["some_other_requirement"],
      },
    });

    expect(result).toEqual([STRIPE_FAILURE_REASONS.GENERIC_INCOMPLETE_SETUP]);
  });

  it("returns multiple failure reasons when applicable", () => {
    const result = getStripeFailureReasons({
      details_submitted: false,
      charges_enabled: false,
      payouts_enabled: false,
      requirements: {
        pending_verification: ["individual.verification.document"],
        currently_due: ["external_account"],
      },
    });

    expect(result).toEqual([
      STRIPE_FAILURE_REASONS.MISSING_BUSINESS_DETAILS,
      STRIPE_FAILURE_REASONS.MISSING_ID_VERIFICATION,
      STRIPE_FAILURE_REASONS.MISSING_BANK_ACCOUNT,
    ]);
  });

  it("returns an empty array when the account is fully enabled", () => {
    const result = getStripeFailureReasons({
      details_submitted: true,
      charges_enabled: true,
      payouts_enabled: true,
      requirements: {},
    });

    expect(result).toEqual([]);
  });
});
