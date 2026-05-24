import React, { useCallback, useMemo, useEffect, useState } from "react";

import {
  DonkiCard,
  DonkiEventIcon,
  EachEvent,
} from "../components/donki/DonkiCard.jsx";
import { useSpaceDashboard } from "../context/useSpaceDashboard.js";
import { CME_RANGE_DAYS } from "../constants/dashboard.js";

function formatDateParam(date) {
  return date.toISOString().split("T")[0];
}

function getCmeRange(offset = 0) {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() - offset * CME_RANGE_DAYS);

  const startDate = new Date(endDate);
  startDate.setDate(endDate.getDate() - (CME_RANGE_DAYS - 1));

  return {
    startDate: formatDateParam(startDate),
    endDate: formatDateParam(endDate),
  };
}

function NewsDashboard() {
  const [cmeData, setCmeData] = useState([]);
  const [flrData, setFlrData] = useState([]);
  const [gstData, setGstData] = useState([]);
  const [ipsData, setIpsData] = useState([]);
  const [sepData, setSepData] = useState([]);
  const [selectedCme, setSelectedCme] = useState(null);
  const [selectedRelated, setSelectedRelated] = useState(null);
  const [cmeRangeOffset, setCmeRangeOffset] = useState(0);

  // **
  // Each Evt
  const [eventType, setEventType] = useState("GST");

  const handleEventClick = (type) => {
    setEventType(type);
  };
  // **

  const { donkiDataCtx, loading, error, fetchDashboardData, fetchCmeRange } =
    useSpaceDashboard();
  const cmeRange = useMemo(
    () => getCmeRange(cmeRangeOffset),
    [cmeRangeOffset]
  );

  useEffect(() => {
    if (!donkiDataCtx) {
      let cancelled = false;

      const loadDashboard = async () => {
        const cmes = await fetchCmeRange(cmeRange);

        if (!cancelled) {
          setCmeData(cmes || []);
          setSelectedCme(cmes?.[0] || null);
        }

        if (cancelled) return;
        await fetchDashboardData(true);
      };

      loadDashboard();

      return () => {
        cancelled = true;
      };
    }
  }, [cmeRange, donkiDataCtx, fetchCmeRange, fetchDashboardData]);

  const handleCmeRangeChange = async (direction) => {
    const nextOffset =
      direction === "older"
        ? cmeRangeOffset + 1
        : Math.max(0, cmeRangeOffset - 1);
    const nextRange = getCmeRange(nextOffset);

    setCmeData([]);
    setSelectedCme(null);
    setSelectedRelated(null);

    const nextCmes = (await fetchCmeRange(nextRange)) || [];

    setCmeRangeOffset(nextOffset);
    setCmeData(nextCmes);
    setSelectedCme(nextCmes[0] || null);
    setSelectedRelated(null);
  };

  // When DONKI data changes, update local state
  useEffect(() => {
    if (donkiDataCtx) {
      setCmeData(donkiDataCtx.cme || []);
      setFlrData(donkiDataCtx.flr || []);
      setSepData(donkiDataCtx.sep || []);
      setGstData(donkiDataCtx.gst || []);
      setIpsData(donkiDataCtx.ips || []);
    }
  }, [donkiDataCtx]);

  // Auto-select first CME when data loads
  useEffect(() => {
    if (cmeData && cmeData.length > 0 && !selectedCme) {
      setSelectedCme(cmeData[0]);
    }
  }, [cmeData, selectedCme]);

  // Helper: get related CMEs
  const getRelatedToCme = useCallback((cme) => {
    const linkedIds = cme?.linkedEvents?.map((e) => e.activityID) || [];
    return {
      relatedFlr: flrData.filter((f) => linkedIds.includes(f.flrID)),
      relatedSep: sepData.filter((s) => linkedIds.includes(s.sepID)),
      relatedGst: gstData.filter((g) => linkedIds.includes(g.gstID)),
      relatedIps: ipsData.filter((s) => linkedIds.includes(s.activityID)),
    };
  }, [flrData, gstData, ipsData, sepData]);

  useEffect(() => {
    if (selectedCme) {
      setSelectedRelated(getRelatedToCme(selectedCme));
    }
  }, [getRelatedToCme, selectedCme]);

  // Helper: get independent Events - of flr, sep, gst, ips
  const getIndependentEvents = useCallback(() => {
    const allLinkedIds = (cmeData ?? []).flatMap(
      (cme) => cme.linkedEvents?.map((e) => e.activityID) || []
    );
    return {
      flr: flrData.filter((f) => !allLinkedIds.includes(f.flrID)),
      sep: sepData.filter((s) => !allLinkedIds.includes(s.sepID)),
      gst: gstData.filter((g) => !allLinkedIds.includes(g.gstID)),
      ips: ipsData.filter((s) => !allLinkedIds.includes(s.activityID)),
    };
  }, [cmeData, flrData, gstData, ipsData, sepData]);

  const indieEvents = useMemo(
    () => getIndependentEvents(),
    [getIndependentEvents]
  );
  const separatedEventData = useMemo(() => {
    const eventData = {
      GST: gstData,
      SEP: sepData,
      IPS: ipsData,
    };

    return eventData[eventType] || [];
  }, [eventType, gstData, ipsData, sepData]);
  const separatedEventsLoading = loading && separatedEventData.length === 0;

  const eventInfo = {
    GST: {
      title: "Geomagnetic Storm",
      description:
        "A temporary disturbance in Earth's magnetic field caused by bursts of solar wind or coronal mass ejections (CMEs). Can affect satellites, power grids, and communications.",
    },
    IPS: {
      title: "Interplanetary Shock",
      description:
        "A sudden jump in solar wind speed, density, or magnetic field strength, usually caused by a CME or solar flare blast wave moving through space.",
    },
    SEP: {
      title: "Solar Energetic Particles",
      description:
        "Fast-moving charged particles released by the Sun during flares or CMEs, which can be harmful to astronauts and spacecraft electronics",
    },
  };

  return (
    <div className="newsDashboardPage">
      <div
        className={`donkiTopLine ${
          loading || separatedEventsLoading ? "donkiTopLineActive" : ""
        }`}
      />

      <DonkiCard
        cme={selectedCme}
        setSelectedCme={setSelectedCme}
        cmeRelated={selectedRelated}
        cmes={cmeData}
        cmeRange={cmeRange}
        cmeRangeOffset={cmeRangeOffset}
        loadingCmeRange={loading}
        onCmeRangeChange={handleCmeRangeChange}
        indieEvents={indieEvents}
      />

      <div className="separatedDashboardCard">
        <div className="dataBlocks">
          <h6>Separated Events</h6>
        </div>
        <div
          className={`donkiTopLine ${
            separatedEventsLoading ? "donkiTopLineActive" : ""
          }`}
        />
        <div className="eachEventContainer">
          <div className="eachTagLine">
            <div className="eachBtnsAndDes">
              <div className="eachEBtns">
                <button
                  onClick={() => handleEventClick("GST")}
                  className={`eEvtBtn ${
                    eventType === "GST" ? "activeEachEvt" : ""
                  }`}
                >
                  <div className="eventIconSlot iconTag">
                    <DonkiEventIcon type="GST" />
                    <span className="secSubTextii">GST</span>
                  </div>
                </button>

                <button
                  onClick={() => handleEventClick("SEP")}
                  className={`eEvtBtn ${
                    eventType === "SEP" ? "activeEachEvt" : ""
                  }`}
                >
                  <div className="eventIconSlot iconTag">
                    <DonkiEventIcon type="SEP" />
                    <span className="secSubTextii">SEP</span>
                  </div>
                </button>

                <button
                  onClick={() => handleEventClick("IPS")}
                  className={`eEvtBtn ${
                    eventType === "IPS" ? "activeEachEvt" : ""
                  }`}
                >
                  <div className="eventIconSlot iconTag">
                    <DonkiEventIcon type="IPS" />
                    <span className="secSubTextii">IPS</span>
                  </div>
                </button>
              </div>
              <div className="selectedEventCopy">
                <div className="eventTitleCount">
                  <h6>{eventInfo[eventType]?.title}</h6>
                  <span className="eventCount">
                    {separatedEventData.length}
                  </span>
                </div>
                <p>{eventInfo[eventType]?.description}</p>
              </div>
            </div>
          </div>

          <EachEvent
            evt={separatedEventData}
            load={separatedEventsLoading}
            err={error}
            evtType={eventType}
          />
        </div>
      </div>
    </div>
  );
}

export default NewsDashboard;
