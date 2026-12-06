export const getIsFirebaseConfigOptionsValid = ({ options }) =>
  options &&
  !Object.values(options).some((option) => option?.length === 0) &&
  typeof options?.apiKey === "string" &&
  typeof options?.authDomain === "string" &&
  typeof options?.projectId === "string";
