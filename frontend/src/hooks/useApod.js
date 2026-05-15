import axios from "axios";
import { useEffect, useState } from "react";

function useApod({ dateParam, resolutionSeek }) {
  const [apodData, setApodData] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  const API_KEY = "O4Mt4YJux79o8Yqqk0V1UjsBQmnDa8ap7ExxMx9q";

  function getApodIdFromDate(dateString) {
    const startDate = new Date("1995-06-16");
    const targetDate = new Date(dateString);
    const today = new Date();

    const diffTime = targetDate - startDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const apodId = diffDays + 1;

    const totalDiffTime = today - startDate;
    const totalDiffDays = Math.floor(totalDiffTime / (1000 * 60 * 60 * 24));
    const totalCount = totalDiffDays + 1;

    return {
      apodId,
      totalCount,
    };
  }

  useEffect(() => {
    if (!dateParam) return;

    const fetchApod = async () => {
      setLoading(true);
      setError(null);

      let currentDate = new Date(dateParam);
      const today = new Date();

      while (currentDate <= today) {
        try {
          const formattedDate = currentDate.toISOString().split("T")[0];
          const response = await axios.get(
            `https://api.nasa.gov/planetary/apod`,
            {
              params: {
                api_key: API_KEY,
                date: formattedDate,
                thumbs: true,
              },
            }
          );

          const {
            title,
            date,
            explanation,
            hdurl,
            url,
            media_type,
            copyright,
            thumbnail_url,
          } = response.data;

          const { apodId, totalCount } = getApodIdFromDate(formattedDate);
          const compactUrl =
            media_type === "image" ? url || hdurl : thumbnail_url || url;

          setApodData({
            id: apodId,
            totalCount: totalCount,
            title,
            date: date,
            explanation,
            url: resolutionSeek === "low" ? url || hdurl : hdurl || url,
            media_type,
            thumbnail_url: compactUrl,
            copyright: copyright || "NASA",
            fullUrl: hdurl || url,
          });
          break;
        } catch (err) {
          if (err.response && err.response.status === 404) {
            currentDate.setDate(currentDate.getDate() + 1);
          } else {
            setError(err);
            console.log(err.message);
            break;
          }
        }
      }
      setLoading(false);
    };

    fetchApod();
  }, [dateParam, resolutionSeek]);
  return { apodData, loading, error, getApodIdFromDate };
}

export { useApod };
