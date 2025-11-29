import React, { useMemo, useContext, useEffect, useState } from "react";

import {
  DonkiCard,
  CmeList,
  IndieFlrGis,
  EachEvent,
} from "../components/donki/DonkiCard.jsx";
import { useEachEvent } from "../hooks/useEachEvent.js";
import { useSpaceDashboard } from "../context/SpaceDashboardContext.jsx";

function NewsDashboard() {
  const [cmeData, setCmeData] = useState([]);
  const [flrData, setFlrData] = useState([]);
  const [gstData, setGstData] = useState([]);
  const [ipsData, setIpsData] = useState([]);
  const [sepData, setSepData] = useState([]);
  const [selectedCme, setSelectedCme] = useState(null);
  const [selectedRelated, setSelectedRelated] = useState(null);

  // **
  // Each Evt
  const [eventType, setEventType] = useState("GST");
  const { data, loadingEach, errorEach, fetchEachEvent } = useEachEvent();

  useEffect(() => {
    fetchEachEvent(eventType);
  }, [eventType]);

  const handleEventClick = (type) => {
    setEventType(type);
    fetchEachEvent(type);
  };
  // **

  const { donkiDataCtx, loading, error, fetchDashboardData } =
    useSpaceDashboard();

  useEffect(() => {
    if (!donkiDataCtx) {
      fetchDashboardData();
    }
  }, [donkiDataCtx, fetchDashboardData]);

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
    if (cmeData && cmeData.length > 0) {
      setSelectedCme(cmeData[0]);
    }
  }, [cmeData]);

  // Helper: get related CMEs
  const getRelatedToCme = (cme) => {
    const linkedIds = cme?.linkedEvents?.map((e) => e.activityID) || [];
    // console.log("link ids", linkedIds);
    return {
      relatedFlr: flrData.filter((f) => linkedIds.includes(f.flrID)),
      relatedSep: sepData.filter((s) => linkedIds.includes(s.sepID)),
      relatedGst: gstData.filter((g) => linkedIds.includes(g.gstID)),
      relatedIps: ipsData.filter((s) => linkedIds.includes(s.activityID)),
    };
  };

  useEffect(() => {
    if (selectedCme) {
      setSelectedRelated(getRelatedToCme(selectedCme));
    }
  }, [selectedCme, flrData, sepData, gstData, ipsData]);

  // Helper: get independent Events - of flr, sep, gst, ips
  const getIndependentEvents = () => {
    const allLinkedIds = (cmeData ?? []).flatMap(
      (cme) => cme.linkedEvents?.map((e) => e.activityID) || []
    );
    return {
      flr: flrData.filter((f) => !allLinkedIds.includes(f.flrID)),
      sep: sepData.filter((s) => !allLinkedIds.includes(s.sepID)),
      gst: gstData.filter((g) => !allLinkedIds.includes(g.gstID)),
      ips: ipsData.filter((s) => !allLinkedIds.includes(s.activityID)),
    };
  };

  const indieEvents = useMemo(
    () => getIndependentEvents(),
    [cmeData, flrData, sepData, gstData, ipsData]
  );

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
      <div className="dataBlocks">
        <h6>Seperated Events</h6>
      </div>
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
                <div className="iconTag">
                  <img className="smallIcon" src="sunMetrix.svg"></img>
                  <span className="secSubTextii">GST</span>
                </div>
              </button>

              <button
                onClick={() => handleEventClick("SEP")}
                className={`eEvtBtn ${
                  eventType === "SEP" ? "activeEachEvt" : ""
                }`}
              >
                <div className="iconTag">
                  <img className="smallIcon" src="sunMetrix.svg"></img>
                  <span className="secSubTextii">SEP</span>
                </div>
              </button>

              <button
                onClick={() => handleEventClick("IPS")}
                className={`eEvtBtn ${
                  eventType === "IPS" ? "activeEachEvt" : ""
                }`}
              >
                <div className="iconTag">
                  <img className="smallIcon" src="sunMetrix.svg"></img>
                  <span className="secSubTextii">IPS</span>
                </div>
              </button>
            </div>
            <p>{eventInfo[eventType]?.description} </p>
          </div>
          <span className="favCount">{data.length}</span>
        </div>

        <EachEvent
          evt={data}
          load={loadingEach}
          err={errorEach}
          evtType={eventType}
        />
      </div>

      <div className="dataBlocks">
        <h6>Each CME & Linked Events</h6>
      </div>

      <h4>Coronal Mass Ejections</h4>
      <span className="" style={{ color: "hsl(0, 0%, 40%)" }}>
        CME are huge bubbles of gas threaded with magnetic field lines that are
        ejected from the Sun over the course of several hours.
      </span>

      <div className="dashboardDonki">
        <div className="cardsDeck">
          {cmeData && cmeData.length === 0 ? (
            <span className="secText">Loading CME Events</span>
          ) : (
            cmeData &&
            cmeData.map((cme, idx) => {
              const relatedToCme = getRelatedToCme(cme);
              return (
                <CmeList
                  key={idx}
                  idx={idx}
                  cme={cme}
                  rToCme={relatedToCme}
                  isSelected={selectedCme?.activityID === cme.activityID}
                  onSelect={() => {
                    setSelectedCme(cme);
                    setSelectedRelated(relatedToCme);
                  }}
                />
              );
            })
          )}
        </div>

        {selectedCme && (
          <DonkiCard
            cme={selectedCme}
            setSelectedCme={setSelectedCme}
            cmeRelated={selectedRelated}
            cmes={cmeData}
          />
        )}

        <div className="indiesContainer">
          <div className="dataBlocks">
            <h6>
              Indie Events from{" "}
              <span>
                {cmeData && cmeData?.[0]?.activityID
                  ? new Date(
                      cmeData[0].activityID.split("T")[0]
                    ).toLocaleDateString("en-GB")
                  : "N/A"}
              </span>
            </h6>
          </div>

          <IndieFlrGis
            flr={indieEvents.flr}
            sep={indieEvents.sep}
            gst={indieEvents.gst}
            ips={indieEvents.ips}
          />
        </div>
      </div>
    </div>
  );
}

export default NewsDashboard;
