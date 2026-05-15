import { useCallback, useEffect, useState, useRef } from "react";
import axios from "axios";

const First_Apod_Date = new Date("1995-06-16");
const today = new Date();
const imageGalleryCache = new Map();

// random date
function getRandomApodDate() {
  const start = First_Apod_Date.getTime();

  const end = today.getTime();
  const randomTime = start + Math.random() * (end - start);
  return new Date(randomTime);
}

function useFetchImgOnly({ count = 18, apiKey, pickAt, enabled = true }) {
  const cacheKey = `${apiKey}:${count}:${pickAt}`;
  const cached = imageGalleryCache.get(cacheKey);
  const [images, setImages] = useState(cached?.items || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const currentDateRef = useRef(cached?.currentDate || null);

  // fetch 1 batch of data
  const fetchBatch = useCallback(
    async (pickAt) => {
      if (!enabled) return;
      setLoading(true);
      setError(null);
      let imgArr = [];

      // start-end date & direction
      let currentDate;
      let direction;

      if (pickAt === "latest") {
        currentDate = currentDateRef.current || new Date(today);
        direction = "backward";
      } else if (pickAt === "oldest") {
        currentDate = currentDateRef.current || new Date(First_Apod_Date);
        direction = "forward";
      } else if (pickAt === "random") {
        currentDate = currentDateRef.current || getRandomApodDate();
        direction = "forward";
      }

      // fetch untill it fills the array
      try {
        while (imgArr.length < count) {
          let startDate, endDate;

          if (direction === "backward") {
            endDate = new Date(currentDate);
            startDate = new Date(currentDate);
            startDate.setDate(startDate.getDate() - 9);
            if (startDate < First_Apod_Date) startDate = First_Apod_Date;
          } else {
            startDate = new Date(currentDate);
            endDate = new Date(currentDate);
            endDate.setDate(endDate.getDate() + 18);
            if (endDate > today) endDate = today;
          }

          // fetch for this range
          const res = await axios.get(`https://api.nasa.gov/planetary/apod`, {
            params: {
              api_key: apiKey,
              start_date: startDate.toISOString().split("T")[0],
              end_date: endDate.toISOString().split("T")[0],
            },
          });

          // sort by Direction
          const sorted = res.data.sort((a, b) => {
            return direction === "backward"
              ? new Date(b.date) - new Date(a.date)
              : new Date(a.date) - new Date(b.date);
          });

          // add collection untill full
          sorted.forEach((item) => {
            if (item.media_type === "image" && imgArr.length < count) {
              imgArr.push({
                date: item.date,
                title: item.title,
                url: item.hdurl || item.url || "",
                thumbnail_url: item.url || item.hdurl || "",
              });
            }
          });

          // move date window
          if (direction === "backward") {
            currentDate = new Date(startDate);
            currentDate.setDate(currentDate.getDate() - 1);
            if (currentDate < First_Apod_Date) break;
          } else {
            currentDate = new Date(endDate);
            currentDate.setDate(currentDate.getDate() + 1);
            if (currentDate > today) break;
          }
        }

        currentDateRef.current = currentDate;

        setImages((prev) => {
          const nextImages = [...prev, ...imgArr];
          imageGalleryCache.set(cacheKey, {
            currentDate,
            items: nextImages,
          });
          return nextImages;
        });
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    },
    [count, apiKey, enabled, pickAt, cacheKey]
  );

  useEffect(() => {
    if (!enabled) return;

    const cachedBatch = imageGalleryCache.get(cacheKey);
    if (cachedBatch) {
      currentDateRef.current = cachedBatch.currentDate;
      setImages(cachedBatch.items);
      return;
    }

    currentDateRef.current = null;
    setImages([]);
    fetchBatch(pickAt);
  }, [cacheKey, enabled, fetchBatch, pickAt]);

  return { images, loading, error, fetchMore: () => fetchBatch(pickAt) };
}

export { useFetchImgOnly };
