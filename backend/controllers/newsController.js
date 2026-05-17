import dotenv from "dotenv";
// import fetch from "node-fetch";

dotenv.config();

const NASA_API_KEY = process.env.NASA_API_KEY;

// ** helper fn
const fetchFromDonki = async (endpoint) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 3);
  const start = startDate.toISOString().split("T")[0];

  const res = await fetch(
    `https://api.nasa.gov/DONKI/${endpoint}?startDate=${start}&api_key=${NASA_API_KEY}`
  );

  if (!res.ok) {
    const message = await res.text();
    throw new Error(
      `Failed to fetch ${endpoint}: ${res.status} ${res.statusText} ${message}`
    );
  }
  return res.json();
};

// ** 1. fn that fetches all DONKI type
const fetchDonkiAll = async () => {
  const [cme, flr, sep, gst, ips] = await Promise.allSettled([
    fetchFromDonki("CME"),
    fetchFromDonki("FLR"),
    fetchFromDonki("SEP"),
    fetchFromDonki("GST"),
    fetchFromDonki("IPS"),
  ]);

  const getValue = (result, endpoint) => {
    if (result.status === "fulfilled" && Array.isArray(result.value)) {
      return result.value;
    }

    console.warn(result.reason?.message || `Failed to fetch ${endpoint}`);
    return [];
  };

  return {
    cme: getValue(cme, "CME"),
    flr: getValue(flr, "FLR"),
    sep: getValue(sep, "SEP"),
    gst: getValue(gst, "GST"),
    ips: getValue(ips, "IPS"),
  };
};

// Helper: fetch latests
export const fetchLatestEvt = async (endpoint) => {
  if (!endpoint) throw new Error("No endpoint receved");

  const startD = new Date();
  startD.setDate(startD.getDate() - 30);
  const start = startD.toISOString().split("T")[0];
  const res = await fetch(
    `https://api.nasa.gov/DONKI/${endpoint}?startDate=${start}&api_key=${NASA_API_KEY}`
  );

  if (!res.ok) {
    const message = await res.text();
    throw new Error(
      `Failed to fetch ${endpoint}: ${res.status} ${res.statusText} ${message}`
    );
  }

  const data = await res.json();
  // Sort by date & get latest 3
  return data
    .sort((a, b) => {
      const dateA = new Date(
        a.startTime || a.eventTime || a.peakTime || a.timeTag || 0
      );
      const dateB = new Date(
        b.startTime || b.eventTime || b.peakTime || b.timeTag || 0
      );
      return dateB - dateA;
    })
    .slice(0, 3);
};
// call helper EachEvent
export const getEachEvent = async (req, res) => {
  try {
    const ep = req.params.event;
    const latestEvents = await fetchLatestEvt(ep);
    res.json(latestEvents);
  } catch (e) {
    console.log(e.message);
    res.json([]);
  }
};

// 2. nasa tech transfer / news api
// const fetchNasaTech = async () => {
//   const res = await fetch(
//     `https://api.nasa.gov/techtransfer/patent/?api_key=${NASA_API_KEY}`
//   );
//   return res.json();
// };

// 3. SpaceX Latest Launch
// const fetchSpaceXLaunches = async () => {
//   const res = await fetch(`https://api.spacexdata.com/v4/launches`);
//   return res.json();
// };

export const getSpaceDashboardData = async (req, res) => {
  try {
    const results = await Promise.allSettled([
      fetchDonkiAll(),
      // fetchNasaTech(),
      // fetchSpaceXLaunches(),
    ]);

    res.status(200).json({
      donki:
        results[0].status === "fulfilled"
          ? results[0].value
          : { error: "Failed to fetch DONKI data" }, // error
      // nasaNews:
      //   results[1].status === "fulfilled"
      //     ? results[1].value
      //     : { error: "Failed to fetch NASA tech transfer data" },
      // spaceX:
      //   results[2].status === "fulfilled"
      //     ? results[2].value
      //     : { error: "Failed to fetch SpaceX launches" },
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
