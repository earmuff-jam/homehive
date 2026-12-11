import React from "react";

import { Navigate, Route, Routes } from "react-router-dom";

import { getRoutes } from "src/utils/getRoutes";

const SubAppRouter = ({ routes, fallbackPath = "/" }) => {
  const builtRoutes = getRoutes(routes);

  return (
    <Routes>
      {builtRoutes}
      <Route path="*" element={<Navigate to={fallbackPath} replace />} />
    </Routes>
  );
};

export default SubAppRouter;
