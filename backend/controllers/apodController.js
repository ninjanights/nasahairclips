import axios from "axios";

import { env } from "../config/env.js";
import { NASA_APOD_URL, NASA_REQUEST_TIMEOUT_MS } from "../constants/nasa.js";
import { mapApodPayload } from "../utils/nasaMappers.js";

const getApodFromNasa = async (params) => {
  const response = await axios.get(NASA_APOD_URL, {
    params: {
      ...params,
      api_key: env.nasaApiKey,
    },
    timeout: NASA_REQUEST_TIMEOUT_MS,
  });

  return mapApodPayload(response.data);
};

export const getApod = async (req, res) => {
  try {
    const { date, thumbs } = req.query;
    const data = await getApodFromNasa({
      date,
      thumbs: thumbs ?? true,
    });

    res.status(200).json(data);
  } catch (e) {
    const status = e.response?.status || 500;
    res.status(status).json({
      error: e.response?.data?.msg || e.message || "Failed to fetch APOD",
    });
  }
};

export const getApodRange = async (req, res) => {
  try {
    const { start_date, end_date, thumbs } = req.query;
    const data = await getApodFromNasa({
      start_date,
      end_date,
      thumbs,
    });

    res.status(200).json(data);
  } catch (e) {
    const status = e.response?.status || 500;
    res.status(status).json({
      error: e.response?.data?.msg || e.message || "Failed to fetch APOD range",
    });
  }
};
