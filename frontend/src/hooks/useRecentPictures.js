import { useState, useEffect, useCallback } from "react";

function useRecentPictures(storageKey = "recentPictures") {
  const [recentPictures, setRecentPictures] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      setRecentPictures(JSON.parse(stored));
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(recentPictures));
  }, [recentPictures, storageKey]);

  const addRecentPicture = useCallback((pic) => {
    setRecentPictures((prev) => {
      const filtered = prev.filter((p) => p.date != pic.date);

      const updated = [pic, ...filtered];

      return updated.slice(0, 9);
    });
  }, []);
  return { recentPictures, addRecentPicture };
}

export { useRecentPictures };
