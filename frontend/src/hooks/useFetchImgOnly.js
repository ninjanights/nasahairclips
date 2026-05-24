import { useCallback, useEffect, useState, useRef } from "react";
import axios from "axios";

import { API_ROUTES } from "../constants/apiRoutes";
import {
  FIRST_APOD_DATE,
  IMAGE_GALLERY_BACKWARD_WINDOW_DAYS,
  IMAGE_GALLERY_FORWARD_WINDOW_DAYS,
} from "../constants/apod";

const today = new Date();
const imageGalleryCache = new Map();

// random date
function getRandomApodDate() {
  const start = FIRST_APOD_DATE.getTime();

  const end = today.getTime();
  const randomTime = start + Math.random() * (end - start);
  return new Date(randomTime);
}

function useFetchImgOnly({ count = 18, pickAt, enabled = true }) {
  const cacheKey = `${count}:${pickAt}`;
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
        currentDate = currentDateRef.current || new Date(FIRST_APOD_DATE);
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
            startDate.setDate(
              startDate.getDate() - IMAGE_GALLERY_BACKWARD_WINDOW_DAYS
            );
            if (startDate < FIRST_APOD_DATE) startDate = FIRST_APOD_DATE;
          } else {
            startDate = new Date(currentDate);
            endDate = new Date(currentDate);
            endDate.setDate(
              endDate.getDate() + IMAGE_GALLERY_FORWARD_WINDOW_DAYS
            );
            if (endDate > today) endDate = today;
          }

          // fetch for this range
          const res = await axios.get(API_ROUTES.apodRange, {
            params: {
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
            if (currentDate < FIRST_APOD_DATE) break;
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
        return imgArr.length;
      } catch (e) {
        setError(e);
        return 0;
      } finally {
        setLoading(false);
      }
    },
    [count, enabled, cacheKey]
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
