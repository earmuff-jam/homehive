import secureLocalStorage from "react-secure-storage";

export const getLoggedInUser = () => secureLocalStorage.getItem("user");
