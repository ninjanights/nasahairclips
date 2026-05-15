import { useCallback, useRef, useState } from "react";

const eachEventCache = new Map();

export const useEachEvent = () => {
  const [data, setData] = useState([]);
  const [loadingEach, setLoadingEach] = useState(false);
  const [errorEach, setErrorEach] = useState(null);
  const loadingRef = useRef(false);

  const fetchEachEvent = useCallback(async (ep) => {
    try {
      if (loadingRef.current) return;

      if (eachEventCache.has(ep)) {
        setData(eachEventCache.get(ep));
        setErrorEach(null);
        return;
      }

      loadingRef.current = true;
      setLoadingEach(true);
      setErrorEach(null);
      const r = await fetch(`/api/newsdashboard/${ep}`);

      if (!r.ok) throw new Error(`FrontEnd: Failed to fetch ${ep}`);
      const j = await r.json();

      eachEventCache.set(ep, j);
      setData(j);
    } catch (e) {
      setErrorEach(e.message);
      setData([]);
    } finally {
      loadingRef.current = false;
      setLoadingEach(false);
    }
  }, []);

  return { data, loadingEach, errorEach, fetchEachEvent };
};
