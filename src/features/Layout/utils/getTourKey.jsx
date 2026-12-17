import { PropertyRouteUri } from "src/constants";

export const getTourKey = (currentUri, expectedStrValue) => {
  const isDynamicPropertyPage =
    currentUri.includes(`/${expectedStrValue}/`) &&
    currentUri.split("/")[2] === expectedStrValue;

  // all properties share same help & support
  return isDynamicPropertyPage ? PropertyRouteUri : currentUri;
};
