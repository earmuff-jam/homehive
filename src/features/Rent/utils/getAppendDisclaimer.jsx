export const getAppendDisclaimer = (parent, senderEmailAddress) => {
  if (typeof parent !== "string") {
    console.debug("Invalid parameter passed, Skipping disclaimer message...");
    return parent;
  }
  return parent.concat(`

This email was sent as a result of an action performed by ${senderEmailAddress}. 

Please do not reply to this email as this is an auto generated email.

`);
};
