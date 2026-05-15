import { createContext, useCallback, useContext, useMemo, useState } from "react";

const SpaceDashboardContext = createContext();

export function SpaceDashboardProvider({ children }) {
  const [donkiDataCtx, setDonkiDataCtx] = useState(null);
  const [nasaTechDataCtx, setNasaTechDataCtx] = useState(null);
  const [spaceXDataCtx, setSpaceXDataCtx] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async (force = false) => {
    if (!force && donkiDataCtx) return donkiDataCtx;
    if (loading) return donkiDataCtx;

    setLoading(true);
    setError(null);
    try {
      const r = await fetch("/api/newsdashboard");
      const j = await r.json();

      setDonkiDataCtx(j.donki);
      setNasaTechDataCtx(j.nasaNews);
      setSpaceXDataCtx(j.spaceX);
      return j.donki;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [donkiDataCtx, loading]);

  const value = useMemo(
    () => ({
      donkiDataCtx,
      nasaTechDataCtx,
      spaceXDataCtx,
      loading,
      error,
      fetchDashboardData,
    }),
    [
      donkiDataCtx,
      error,
      fetchDashboardData,
      loading,
      nasaTechDataCtx,
      spaceXDataCtx,
    ]
  );

  return (
    <SpaceDashboardContext.Provider value={value}>
      {children}
    </SpaceDashboardContext.Provider>
  );
}
export function useSpaceDashboard() {
  return useContext(SpaceDashboardContext);
}
