import { useContext } from "react";

import { SpaceDashboardContext } from "./dashboardContextValue";

export function useSpaceDashboard() {
  return useContext(SpaceDashboardContext);
}
