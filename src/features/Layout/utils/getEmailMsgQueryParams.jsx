import { OPT_OUT_OF_ANALYTICS_ENUM_VALUE } from "features/Layout/constants";

export const getEmailMsgQueryParams = (subject = "") => {
  if (subject === "") {
    return { subject: "", message: "" };
  }
  if (subject == OPT_OUT_OF_ANALYTICS_ENUM_VALUE) {
    return {
      subject: "Opt out of analytics",
      message: "Please opt me out me out of analytics",
    };
  }
};
