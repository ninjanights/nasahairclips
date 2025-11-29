import { useState } from "react";

export const useEachEvent = () => {
  const [data, setData] = useState([]);
  const [loadingEach, setLoadingEach] = useState(false);
  const [errorEach, setErrorEach] = useState(null);

  const fetchEachEvent = async (ep) => {
    try {
      if (loadingEach) return;
      setLoadingEach(true);
      setErrorEach(null);
      const r = await fetch(`/api/newsdashboard/${ep}`);

      if (!r.ok) throw new Error(`FrontEnd: Failed to fetch ${ep}`);
      const j = await r.json();

      setData(j);
    } catch (e) {
      setErrorEach(e.message);
      setData([]);
    } finally {
      setLoadingEach(false);
    }
  };
  return { data, loadingEach, errorEach, fetchEachEvent };
};
