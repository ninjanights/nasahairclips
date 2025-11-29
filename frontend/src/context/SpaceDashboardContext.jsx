import { createContext, useContext, useState } from "react";

const SpaceDashboardContext = createContext();

export function SpaceDashboardProvider({ children }) {
  const [donkiDataCtx, setDonkiDataCtx] = useState(null);
  const [nasaTechDataCtx, setNasaTechDataCtx] = useState(null);
  const [spaceXDataCtx, setSpaceXDataCtx] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchDashboardData() {
    setLoading(true);
    setError(null);
    try {
      const r = await fetch("/api/newsdashboard");
      const j = await r.json();

      setDonkiDataCtx(j.donki);
      setNasaTechDataCtx(j.nasaNews);
      setSpaceXDataCtx(j.spaceX);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SpaceDashboardContext.Provider
      value={{
        donkiDataCtx,
        nasaTechDataCtx,
        spaceXDataCtx,
        loading,
        error,
        fetchDashboardData,
      }}
    >
      {children}
    </SpaceDashboardContext.Provider>
  );
}
export function useSpaceDashboard() {
  return useContext(SpaceDashboardContext);
}
