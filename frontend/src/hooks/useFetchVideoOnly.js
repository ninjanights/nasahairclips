import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";

const First_Apod_Date = new Date("1995-06-16");
const today = new Date();
const videoGalleryCache = new Map();
const windowSizeByDirection = {
  backward: 45,
  forward: 45,
};

function getRandomApodDate() {
  const start = First_Apod_Date.getTime();
  const end = today.getTime();
  const randomTime = start + Math.random() * (end - start);
  return new Date(randomTime);
}

function movePastRange(direction, startDate, endDate) {
  const nextDate =
    direction === "backward" ? new Date(startDate) : new Date(endDate);
  nextDate.setDate(nextDate.getDate() + (direction === "backward" ? -1 : 1));
  return nextDate;
}

function useFetchVideoOnly({ count = 11, apiKey, pickAt, enabled = true }) {
  const cacheKey = `${apiKey}:${count}:${pickAt}`;
  const cached = videoGalleryCache.get(cacheKey);
  const [videos, setVideos] = useState(cached?.items || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const currentDateRef = useRef(cached?.currentDate || null);

  const fetchBatch = useCallback(async () => {
    if (!enabled) return;
    setLoading(true);
    setError(null);

    let videoArr = [];
    let currentDate;
    let direction;

    if (pickAt === "latest") {
      currentDate = currentDateRef.current || new Date(today);
      direction = "backward";
    } else if (pickAt === "oldest") {
      currentDate = currentDateRef.current || new Date(First_Apod_Date);
      direction = "forward";
    } else {
      currentDate = currentDateRef.current || getRandomApodDate();
      direction = "backward";
    }

    let requestCount = 0;
    while (videoArr.length < count && requestCount < 24) {
      requestCount += 1;
      let startDate;
      let endDate;

      if (direction === "backward") {
        endDate = new Date(currentDate);
        startDate = new Date(currentDate);
        startDate.setDate(
          startDate.getDate() - windowSizeByDirection.backward
        );
        if (startDate < First_Apod_Date) startDate = First_Apod_Date;
      } else {
        startDate = new Date(currentDate);
        endDate = new Date(currentDate);
        endDate.setDate(endDate.getDate() + windowSizeByDirection.forward);
        if (endDate > today) endDate = today;
      }

      try {
        const res = await axios.get("https://api.nasa.gov/planetary/apod", {
          params: {
            api_key: apiKey,
            start_date: startDate.toISOString().split("T")[0],
            end_date: endDate.toISOString().split("T")[0],
            thumbs: true,
          },
        });

        const sorted = res.data.sort((a, b) => {
          return direction === "backward"
            ? new Date(b.date) - new Date(a.date)
            : new Date(a.date) - new Date(b.date);
        });

        sorted.forEach((item) => {
          if (item.media_type === "video" && videoArr.length < count) {
            videoArr.push({
              date: item.date,
              title: item.title,
              url: item.url || "",
              thumbnail_url: item.thumbnail_url || "",
              media_type: item.media_type,
            });
          }
        });
      } catch (e) {
        if (e.response?.status !== 500) {
          setError(e);
          break;
        }
      }

      if (videoArr.length) {
        setVideos((prev) => {
          const knownDates = new Set(prev.map((item) => item.date));
          const newVideos = videoArr.filter(
            (item) => !knownDates.has(item.date)
          );
          return [...prev, ...newVideos];
        });
      }

      currentDate = movePastRange(direction, startDate, endDate);
      if (currentDate < First_Apod_Date || currentDate > today) break;
    }

    currentDateRef.current = currentDate;
    setVideos((prev) => {
      videoGalleryCache.set(cacheKey, {
        currentDate,
        items: prev,
      });
      return prev;
    });
    setLoading(false);
  }, [apiKey, count, enabled, pickAt, cacheKey]);

  useEffect(() => {
    if (!enabled) return;

    const cachedBatch = videoGalleryCache.get(cacheKey);
    if (cachedBatch) {
      currentDateRef.current = cachedBatch.currentDate;
      setVideos(cachedBatch.items);
      return;
    }

    currentDateRef.current = null;
    setVideos([]);
    fetchBatch();
  }, [cacheKey, enabled, fetchBatch]);

  return { videos, loading, error, fetchMore: fetchBatch };
}

export { useFetchVideoOnly };
