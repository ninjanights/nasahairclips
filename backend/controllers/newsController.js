import axios from "axios";

import { env } from "../config/env.js";
import {
  CME_LOOKBACK_DAYS,
  DEFAULT_DONKI_LOOKBACK_DAYS,
  DONKI_CACHE_TTL_MS,
  NASA_DONKI_BASE_URL,
  NASA_REQUEST_TIMEOUT_MS,
  NASA_RETRY_COUNT,
  NASA_RETRY_DELAY_MS,
} from "../constants/nasa.js";
import { getPastDateRange } from "../utils/dateRange.js";
import { mapDonkiPayload } from "../utils/nasaMappers.js";

const donkiCache = new Map();
const pendingDonkiRequests = new Map();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const shouldRetryNasaRequest = (error) => {
  const status = error.response?.status;
  return status === 429 || status === 503 || status >= 500 || !status;
};

const getDonkiCacheKey = (endpoint, range) =>
  `${endpoint}:${range.startDate}:${range.endDate}`;

// ** helper fn
const fetchFromDonki = async (
  endpoint,
  range = getPastDateRange(DEFAULT_DONKI_LOOKBACK_DAYS)
) => {
  const cacheKey = getDonkiCacheKey(endpoint, range);
  const cached = donkiCache.get(cacheKey);

  if (cached && Date.now() - cached.cachedAt < DONKI_CACHE_TTL_MS) {
    return cached.data;
  }

  if (pendingDonkiRequests.has(cacheKey)) {
    return pendingDonkiRequests.get(cacheKey);
  }

  const request = (async () => {
    let lastError;

    for (let attempt = 0; attempt <= NASA_RETRY_COUNT; attempt += 1) {
      try {
        const res = await axios.get(`${NASA_DONKI_BASE_URL}/${endpoint}`, {
          params: {
            startDate: range.startDate,
            endDate: range.endDate,
            api_key: env.nasaApiKey,
          },
          timeout: NASA_REQUEST_TIMEOUT_MS,
        });

        const data = mapDonkiPayload(endpoint, res.data);

        donkiCache.set(cacheKey, {
          cachedAt: Date.now(),
          data,
        });

        return data;
      } catch (error) {
        lastError = error;

        if (attempt >= NASA_RETRY_COUNT || !shouldRetryNasaRequest(error)) {
          break;
        }

        await sleep(NASA_RETRY_DELAY_MS * (attempt + 1));
      }
    }

    throw lastError;
  })();

  pendingDonkiRequests.set(cacheKey, request);

  try {
    return await request;
  } finally {
    pendingDonkiRequests.delete(cacheKey);
  }
};

// ** 1. fn that fetches all DONKI type
const fetchDonkiAll = async () => {
  const endpoints = [
    ["cme", "CME", getPastDateRange(CME_LOOKBACK_DAYS)],
    ["flr", "FLR"],
    ["sep", "SEP"],
    ["gst", "GST"],
    ["ips", "IPS"],
  ];
  const donki = {
    cme: [],
    flr: [],
    sep: [],
    gst: [],
    ips: [],
  };

  for (const [key, endpoint, range] of endpoints) {
    try {
      const data = await fetchFromDonki(endpoint, range);
      donki[key] = Array.isArray(data) ? data : [];
    } catch (error) {
      console.warn(error.response?.data?.msg || `Failed to fetch ${endpoint}`);
    }
  }

  return donki;
};

export const getCmeRange = async (req, res) => {
  try {
    const range =
      req.query.startDate && req.query.endDate
        ? {
            startDate: req.query.startDate,
            endDate: req.query.endDate,
          }
        : getPastDateRange(CME_LOOKBACK_DAYS);

    const cme = await fetchFromDonki("CME", range);
    res.status(200).json({
      cme: Array.isArray(cme) ? cme : [],
      range,
    });
  } catch (e) {
    console.warn(e.response?.data?.msg || e.message);
    res.status(200).json({
      cme: [],
      range:
        req.query.startDate && req.query.endDate
          ? {
              startDate: req.query.startDate,
              endDate: req.query.endDate,
            }
          : getPastDateRange(CME_LOOKBACK_DAYS),
      error: "NASA DONKI is temporarily unavailable.",
    });
  }
};

export const getSpaceDashboardData = async (req, res) => {
  try {
    const donki = await fetchDonkiAll();

    res.status(200).json({
      donki,
    });
  } catch (e) {
    console.warn(e.response?.data?.msg || e.message);
    res.status(200).json({
      donki: {
        cme: [],
        flr: [],
        sep: [],
        gst: [],
        ips: [],
      },
      error: "NASA DONKI is temporarily unavailable.",
    });
  }
};
