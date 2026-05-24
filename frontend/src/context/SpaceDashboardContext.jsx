import axios from "axios";
import { useCallback, useMemo, useState } from "react";

import { API_ROUTES } from "../constants/apiRoutes";
import {
  EMPTY_DONKI_DATA,
  SpaceDashboardContext,
} from "./dashboardContextValue";

export function SpaceDashboardProvider({ children }) {
  const [donkiDataCtx, setDonkiDataCtx] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async (force = false) => {
    if (!force && donkiDataCtx) return donkiDataCtx;
    if (loading) return donkiDataCtx;

    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(API_ROUTES.newsDashboard);

      setDonkiDataCtx(data.donki);
      return data.donki;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      setDonkiDataCtx(EMPTY_DONKI_DATA);
      return EMPTY_DONKI_DATA;
    } finally {
      setLoading(false);
    }
  }, [donkiDataCtx, loading]);

  const fetchCmeRange = useCallback(async ({ startDate, endDate }) => {
    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.get(API_ROUTES.cmeRange, {
        params: {
          startDate,
          endDate,
        },
      });

      setDonkiDataCtx((current) => ({
        ...(current || {}),
        cme: data.cme || [],
      }));

      return data.cme || [];
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      donkiDataCtx,
      loading,
      error,
      fetchDashboardData,
      fetchCmeRange,
    }),
    [
      donkiDataCtx,
      error,
      fetchCmeRange,
      fetchDashboardData,
      loading,
    ]
  );

  return (
    <SpaceDashboardContext.Provider value={value}>
      {children}
    </SpaceDashboardContext.Provider>
  );
}
