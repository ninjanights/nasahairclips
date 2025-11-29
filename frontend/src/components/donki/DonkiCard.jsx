import React, { useState, useEffect } from "react";
import "./cme.css";
import SunMap from "../SunMap";
function EachEvent({ evt, load, err, evtType }) {
  console.log("evetn", evt);

  if (load) return;
  if (err) return <p style={{ color: "red" }}>{err}</p>;
  if (!evt || evt.length === 0)
    return (
      <p style={{ color: "green" }}>Theres no {evtType} in last 30 days.</p>
    );

  return (
    <div className="eachEvtCardsBox">
      {/* gst */}
      {evtType === "GST" && (
        <div className="eachEvtCards">
          <h6 className="eachTitle">Geomagnetic Storm</h6>
          <div className="cardR">
            {evt.map((item, idx) => (
              <div key={idx} className="eachEvtCard">
                <div className="flrIdRange">
                  <div className="evtNameId">
                    <img className="smallIcon" src="comet.svg"></img>
                    <h6 className="dId">{item.gstID}</h6>
                  </div>

                  <span className="range">
                    {item.allKpIndex?.[0]?.kpIndex ?? "N/A"}
                  </span>
                </div>

                <div className="pTable">
                  <div className="pRow">
                    <span className="pKey">Start Time:</span>
                    <p className="pVal">
                      {new Date(item.startTime).toLocaleString()}
                    </p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Source:</span>
                    <p className="pVal">{item.allKpIndex?.[0]?.source}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* sep */}
      {evtType === "SEP" && (
        <div className="eachEvtCards">
          <h6 className="eachTitle">Solar Energetic Particles</h6>
          <div className="cardR">
            {evt.map((item, idx) => (
              <div key={idx} className="eachEvtCard">
                <div className="flrIdRange">
                  <div className="evtNameId">
                    <img className="smallIcon" src="comet.svg"></img>
                    <h6 className="dId">{item.sepID}</h6>
                  </div>

                  <span className="range">{item.maxFlux ?? "N/A"}</span>
                </div>

                <div className="pTable">
                  <div className="pRow">
                    <span className="pKey">Event Time:</span>
                    <p className="pVal">
                      {new Date(item.eventTime).toLocaleString()}
                    </p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Max Flux:</span>
                    <p className="pVal">{item?.maxFlux || ""}</p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Max Flux Time:</span>
                    <p className="pVal">
                      {item?.maxFluxTime
                        ? new Date(item.maxFluxTime).toLocaleString()
                        : "N/A"}
                    </p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Location:</span>
                    <p className="pVal">{item?.location || ""}</p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Instruments:</span>
                    <div className="insHold">
                      {item?.instruments?.map((ins, i) => (
                        <p className="iIns" key={i}>
                          {ins?.displayName}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ips */}
      {evtType === "IPS" && (
        <div className="eachEvtCards">
          <h6 className="eachTitle">Interplanetary Shock</h6>
          <div className="cardR">
            {evt.map((item, idx) => (
              <div key={idx} className="eachEvtCard">
                <div className="flrIdRange">
                  <div className="evtNameId">
                    <img className="smallIcon" src="comet.svg"></img>
                    <h6 className="dId">{item.activityID}</h6>
                  </div>
                </div>

                <div className="pTable">
                  <div className="pRow">
                    <span className="pKey">Event Time:</span>
                    <p className="pVal">
                      {new Date(item.eventTime).toLocaleString()}
                    </p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Location:</span>
                    <p className="pVal">{item.location}</p>
                  </div>

                  <div className="pRow">
                    <span className="pKey">Instruments:</span>
                    <div className="insHold">
                      {item?.instruments?.map((ins, i) => (
                        <p className="iIns" key={i}>
                          {ins?.displayName}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function IndieFlrGis({ flr, sep, gst, ips }) {
  const [showIFlr, setShowIflr] = useState(false);
  const [showIGst, setShowIGst] = useState(false);
  const [showISep, setShowISep] = useState(false);
  const [showIIps, setShowIIps] = useState(false);
  console.log(
    flr.length === 0 && sep.length === 0 && gst.length === 0 && ips.length === 0
  );
  console.log(flr, gst, ips, sep);

  return flr.length === 0 &&
    sep.length === 0 &&
    gst.length === 0 &&
    ips.length === 0 ? (
    <p className="emptyValText">No independent FLR, GST, SEP, IPS are there.</p>
  ) : (
    <div className="indieRack">
      {!flr || flr.length === 0 ? null : (
        <div className="flrSec">
          {/* toggle Btn & Tag */}
          <div className="tBtnAndDes">
            <div className="countAndSeek">
              <div className="iconTag">
                <img className="smallIcon" src="sunMetrix.svg"></img>
                <span className="secSubTextii">FLR</span>
              </div>
              <p className="iItemDes">
                A solar flare is the Sun's heartbeat made visible - a sudden
                blaze of light, born from tangled magnetic fields, racing across
                the cosmos at the speed of thought, whispering both beauty and
                warning to Earth.
              </p>
            </div>
            <div className="countAndSeek">
              <span className="favCount">{flr.length}</span>
              <button
                onClick={() => setShowIflr((p) => !p)}
                className="toggleBtn"
              >
                {showIFlr ? "Hide" : "Seek"}
              </button>
            </div>
          </div>

          {showIFlr && (
            <div className="flrCardsHolder">
              {flr.map((f) => (
                <div key={f.flrID} className="rFlrs">
                  <div className="flrIdRange">
                    <div className="evtNameId">
                      <div className="iconTag">
                        <img className="smallIcon" src="sunMetrix.svg"></img>
                        <span className="secSubTextii">FLR</span>
                      </div>
                      <h6 className="dId">{f.flrID}</h6>
                    </div>

                    <span className="range">{f.classType}</span>
                  </div>
                  <div className="pTable">
                    <div className="pRow">
                      <span className="pKey">Peak Time:</span>
                      <p className="pVal">
                        {new Date(f.peakTime).toLocaleString()}
                      </p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Begin:</span>
                      <p className="pVal">
                        {new Date(f.beginTime).toLocaleString()}
                      </p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">End:</span>
                      <time className="pVal">
                        {new Date(f.endTime).toLocaleString()}
                      </time>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Source Location:</span>
                      <p className="pVal">{f.sourceLocation || "N/A"}</p>
                    </div>
                    <div className="pRow">
                      <span className="pKey">Active Region:</span>
                      <p className="pVal">{f.activeRegionNum || "N/A"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* gst */}
      {!gst || gst.length === 0 ? null : (
        <div className="flrSec">
          {/* toggle Btn & Tag */}
          <div className="tBtnAndDes">
            <div className="countAndSeek">
              <div className="iconTag">
                <img className="smallIcon" src="sunMetrix.svg"></img>
                <span className="secSubTextii">GST</span>
              </div>
              <p className="iItemDes">
                A temporary disturbance in Earth's magnetic field caused by
                bursts of solar wind or coronal mass ejections (CMEs). Can
                affect satellites, power grids, and communications.
              </p>
            </div>
            <div className="countAndSeek">
              <span className="favCount">{gst.length}</span>
              <button
                onClick={() => setShowIGst((p) => !p)}
                className="toggleBtn"
              >
                {showIGst ? "Hide" : "Seek"}
              </button>
            </div>
          </div>

          {showIGst && (
            <div className="flrCardsHolder">
              {gst.map((g) => (
                <div key={g.gstID} className="rFlrs">
                  <div className="flrIdRange">
                    <div className="evtNameId">
                      <div className="iconTag">
                        <img className="smallIcon" src="sunMetrix.svg"></img>
                        <span className="secSubTextii">GST</span>
                      </div>
                      <h6 className="dId">{g.gstID}</h6>
                    </div>
                    <span className="range">{g.maxKp}</span>
                  </div>
                  <div className="pTable">
                    <div className="pRow">
                      <span className="pKey">Start Time:</span>
                      <p className="pVal">
                        {new Date(g.startTime).toLocaleString()}
                      </p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Source:</span>
                      <p className="pVal">
                        {new Date(g.source).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* sep */}
      {!sep || sep.length === 0 ? null : (
        <div className="flrSec">
          {/* toggle Btn & Tag */}
          <div className="tBtnAndDes">
            <div className="countAndSeek">
              <div className="iconTag">
                <img className="smallIcon" src="sunMetrix.svg"></img>
                <span className="secSubTextii">SEP</span>
              </div>
              <p className="iItemDes">
                Fast-moving charged particles released by the Sun during flares
                or CMEs, which can be harmful to astronauts and spacecraft
                electronics.
              </p>
            </div>
            <div className="countAndSeek">
              <span className="favCount">{sep.length}</span>
              <button
                onClick={() => setShowISep((p) => !p)}
                className="toggleBtn"
              >
                {showISep ? "Hide" : "Seek"}
              </button>
            </div>
          </div>

          {showISep && (
            <div className="flrCardsHolder">
              {sep.map((s) => (
                <div key={s.sepID} className="rFlrs">
                  <div className="flrIdRange">
                    {" "}
                    <div className="evtNameId">
                      <div className="iconTag">
                        <img className="smallIcon" src="sunMetrix.svg"></img>
                        <span className="secSubTextii">SEP</span>
                      </div>
                      <h6 className="dId">{s.sepID}</h6>
                    </div>
                    <span className="range">{s.maxFlux || "N/A"}</span>
                  </div>
                  <div className="pTable">
                    <div className="pRow">
                      <span className="pKey">Event Time:</span>
                      <p className="pVal">
                        {new Date(s.startTime).toLocaleString()}
                      </p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Max Flux:</span>
                      <p className="pVal">{s.maxFlux || ""}</p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Max Flux Time:</span>
                      <p className="pVal">
                        {s?.maxFluxTime
                          ? new Date(s.maxFluxTime).toLocaleString()
                          : "N/A"}
                      </p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Location:</span>
                      <p className="pVal">{s.location}</p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Instruments:</span>
                      <div className="insHold">
                        {s?.instruments?.map((ins, i) => (
                          <p className="iIns" key={i}>
                            {ins?.displayName}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* IPS */}
      {!ips || ips.length === 0 ? null : (
        <div className="flrSec">
          {/* toggle Btn & Tag */}
          <div className="tBtnAndDes">
            <div className="countAndSeek">
              <div className="iconTag">
                <img className="smallIcon" src="sunMetrix.svg"></img>
                <span className="secSubTextii">IPS</span>
              </div>
              <p className="iItemDes">
                A sudden jump in solar wind speed, density, or magnetic field
                strength, usually caused by a CME or solar flare blast wave
                moving through space.
              </p>
            </div>
            <div className="countAndSeek">
              <span className="favCount">{ips.length}</span>
              <button
                onClick={() => setShowIIps((p) => !p)}
                className="toggleBtn"
              >
                {showIIps ? "Hide" : "Seek"}
              </button>
            </div>
          </div>

          {showIIps && (
            <div className="flrCardsHolder">
              {ips.map((i) => (
                <div key={i.sepID} className="rFlrs">
                  <div className="flrIdRange">
                    <div className="evtNameId">
                      <div className="iconTag">
                        <img className="smallIcon" src="sunMetrix.svg"></img>
                        <span className="secSubTextii">IPS</span>
                      </div>
                      <h6 className="dId">{i.activityID}</h6>
                    </div>
                  </div>
                  <div className="pTable">
                    <div className="pRow">
                      <span className="pKey">Event Time:</span>
                      <p className="pVal">
                        {new Date(i.eventTime).toLocaleString()}
                      </p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Location:</span>
                      <p className="pVal">{i.location || ""}</p>
                    </div>

                    <div className="pRow">
                      <span className="pKey">Instruments:</span>
                      <div className="insHold">
                        {i?.instruments?.map((ins, i) => (
                          <p className="iIns" key={i}>
                            {ins?.displayName}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CmeList({ cme, rToCme, idx, isSelected, onSelect }) {
  console.log("rtocmeee", rToCme);

  return (
    <div
      className={`donkiCardList ${isSelected ? "selectedList" : ""}`}
      onClick={onSelect}
    >
      {/* cme */}
      <div className="blobList">
        <div className="iconAndHead">
          <div className="iconTag">
            <img className="smallIcon" src="sunCalm.svg"></img>
            <span className="secSubTextii">CME</span>
          </div>
          <div className="listHead" onClick={onSelect}>
            <h6 className={`listId ${isSelected ? "selectedList" : ""}`}>
              {cme.activityID}
            </h6>

            <p className={`listSpeed ${isSelected ? "selectedList" : ""}`}>
              <span
                className="midSpan"
                style={{
                  color:
                    cme.cmeAnalyses[0].speed < 400
                      ? "#198378"
                      : cme.cmeAnalyses[0].speed <= 800
                      ? "#966307"
                      : "#891333",
                }}
              >
                {cme.cmeAnalyses[0].speed}
              </span>{" "}
              Km/s
            </p>
          </div>
        </div>
      </div>

      {/* flr */}
      {rToCme?.relatedFlr?.map((flr) => (
        <div key={flr.flrID} className="blobList flrBlob">
          <div className="iconAndHead">
            <div className="iconTag">
              <img className="smallIcon" src="sunMetrix.svg"></img>
              <span className="secSubTextii">FLR</span>
            </div>
            <div className="listHead">
              <h6 className="listId">{flr.classType}</h6>
              <p className="listTimes">
                Peak: {new Date(flr.peakTime).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* gst */}
      {rToCme?.relatedGst?.map((gst) => (
        <div key={gst.gstID} className="blobList flrBlob">
          <div className="iconAndHead">
            <div className="iconTag">
              <img className="smallIcon" src="sunMetrix.svg"></img>
              <span className="secSubTextii">GST</span>
            </div>
            <div className="listHead">
              {gst.allKpIndex.map((g, i) => (
                <h6 className="listId" kay={i}>
                  {g.kpIndex}
                </h6>
              ))}
              <p className="listTimes">
                Start Time: {new Date(gst.startTime).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* sep */}
      {rToCme?.relatedSep?.map((sep) => (
        <div key={sep.sepID} className="blobList flrBlob">
          <div className="iconAndHead">
            <div className="iconTag">
              <img className="smallIcon" src="sunMetrix.svg"></img>
              <span className="secSubTextii">SEP</span>
            </div>
            <div className="listHead">
              <p className="listTimes">
                Event Time: {new Date(sep.eventTime).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* ips */}
      {rToCme?.relatedIps?.map((ips) => (
        <div key={ips.activityID} className="blobList flrBlob">
          <div className="iconAndHead">
            <div className="iconTag">
              <img className="smallIcon" src="sunMetrix.svg"></img>
              <span className="secSubTextii">IPS</span>
            </div>
            <div className="listHead">
              <p className="listTimes">
                Event Time: {new Date(ips.eventTime).toLocaleString()}
              </p>
              <p className="listTimes">Location: {ips?.location}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function DonkiCard({ cme, cmeRelated, cmes, setSelectedCme }) {
  // console.log("rolllllls", cmes);

  const FLR = cmeRelated?.relatedFlr?.map((f) => ({
    id: f.flrID,
    start: f.beginTime,
    end: f.endTime,
    peak: f.peakTime,
    classType: f.classType,
    location: f.sourceLocation,
    region: f.activeRegionNum,
  }));
  const GST = cmeRelated?.relatedGst?.map((g) => ({
    id: g.gstID,
    startTime: g.startTime,
    source: g.allKpIndex?.[0]?.source,
    maxKp: Math.max(...g.allKpIndex.map((k) => k.kpIndex)) || "N/A",
  }));
  const SEP = cmeRelated?.relatedSep?.map((s) => ({
    id: s.sepID,
    start: s.eventTime,
    maxFlux: s.maxFlux,
    maxFluxTime: s.maxFluxTime,
    location: s?.location || "",
    instruments: s?.instruments || [],
  }));
  const IPS = cmeRelated?.relatedIps?.map((i) => ({
    id: i.activityID,
    eventTime: i.eventTime,
    location: i.location,
    instruments: i.instruments,
  }));

  const formatTime = (isoString) => {
    if (!isoString) return "No data";
    const dateObj = new Date(isoString);
    const day = String(dateObj.getDate()).padStart(2, "0");
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const year = String(dateObj.getFullYear());
    const hours = String(dateObj.getHours()).padStart(2, "0");
    const minutes = String(dateObj.getMinutes()).padStart(2, "0");
    const seconds = String(dateObj.getSeconds()).padStart(2, "0");
    return {
      eventDate: `${day}/${month}/${year}`,
      eventTime: `${hours}:${minutes}:${seconds}`,
    };
  };
  const { eventDate, eventTime } = formatTime(cme.startTime);

  const typeMap = {
    C: "Common",
    S: "Streamer Blowout",
    O: "Other",
  };

  // eta Earth
  function etaEarth(startTime, speedKMS) {
    const earthSunD = 149597870;
    const totalTimeInSec = earthSunD / speedKMS;
    const start = new Date(startTime).getTime();
    const arrival = start + totalTimeInSec * 1000;
    const now = Date.now();
    const percentageComplete = Math.min(
      100,
      Math.max(0, ((now - start) / (totalTimeInSec * 1000)) * 100)
    );

    return {
      percentageComplete: percentageComplete.toFixed(2),
      arrivalTime: new Date(arrival).toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  }
  const { percentageComplete, arrivalTime } = etaEarth(
    cme.startTime,
    cme.cmeAnalyses[0]?.speed
  );

  return (
    <div className="dashContWrapper">
      <div className="dashContainer">
        <div className="cmeAndRelatedHolder">
          <div className="eachCmeCard" key={cme.activityID}>
            {/* time and date */}
            <div className="headings">
              <div className="evtNameId">
                <div className="iconTag">
                  <img className="smallIcon" src="sunCalm.svg"></img>
                  <span className="secSubTextii">CME</span>
                </div>

                <h6 className="dId">{cme.activityID}</h6>
              </div>
              <p className="listSpeed listSpeedSmall">
                <span
                  className="tagSpeed"
                  style={{
                    color:
                      cme.cmeAnalyses[0].speed < 400
                        ? "#198378"
                        : cme.cmeAnalyses[0].speed <= 800
                        ? "#966307"
                        : "#891333",
                  }}
                >
                  {cme.cmeAnalyses[0].speed}
                </span>{" "}
                Km/s
              </p>
            </div>
            {/* earth travel time */}
            <div className="etaEarth">
              <h6 className="boxText">Travel time to earth</h6>

              <div className="etaComplete">
                <p className="smallSpan">
                  Reaches Earth: <span>{arrivalTime}</span>
                </p>
                <p className="smallSpan">
                  Completed:{" "}
                  <span className="midSpan"> {percentageComplete}%</span>
                </p>
              </div>
              <div className="progressBar">
                <div
                  className="progressFill"
                  style={{ width: `${percentageComplete}%` }}
                ></div>
              </div>
            </div>

            <div className="cmeInfoBoxes">
              <div className="startTime">
                <span className="boxText">Start Time</span>
                <span>{eventDate}</span>
                <span>{eventTime}</span>
              </div>

              <div className="CmeLocation">
                <span className="boxText">Location</span>
                <span>
                  {cme.sourceLocation !== ""
                    ? cme.sourceLocation
                    : "Not Provided"}
                </span>
                <span>
                  Active Region:{" "}
                  {cme.activeRegionNum !== null
                    ? cme.activeRegionNum
                    : "Not Provided"}
                </span>
              </div>

              <div className="CmeSpeed">
                <span className="boxText">Speed</span>
                <span className="bigSpan">{cme.cmeAnalyses[0].speed}</span>
                <span> Km/s</span>
              </div>

              <div className="CmeHalfAngle">
                <span className="boxText">Half Angle</span>
                <span className="bigSpan">{cme.cmeAnalyses[0].halfAngle}°</span>
                <span>{typeMap[cme.cmeAnalyses[0].type]}</span>
              </div>
            </div>

            <div className="analysisBox">
              <h4 className="boxText">Analysis Details</h4>
              <div className="adBox">
                <span className="smallSpan">Latitude:</span>
                <span className="adVal">
                  {" "}
                  {cme.cmeAnalyses[0].latitude !== null &&
                  cme.cmeAnalyses[0].longitude !== null
                    ? cme.cmeAnalyses[0].latitude
                    : "N/A"}
                </span>
              </div>
              <div className="adBox">
                <span className="smallSpan">Longitude:</span>
                <span className="adVal">
                  {cme.cmeAnalyses[0].longitude !== null &&
                  cme.cmeAnalyses[0].latitude !== null
                    ? cme.cmeAnalyses[0].longitude
                    : "N/A"}
                </span>
              </div>
              <div className="adBox">
                <span className="smallSpan">Most Accurate:</span>
                <span className="adVal">
                  {cme.cmeAnalyses[0].isMostAccurate === true ? "Yes" : "No"}
                </span>
              </div>

              <div className="adBox">
                <span className="smallSpan">Accuracy Level:</span>
                <span className="adVal">{cme.cmeAnalyses[0].levelOfData}</span>
              </div>
            </div>

            <div className="observingInstruments">
              <h6 className="instHead">Observing Instruments</h6>
              <div className="instHolder">
                {cme.instruments.map((ins, i) => (
                  <span className="eachInst" key={i}>
                    {ins.displayName}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="sunHolder">
            <SunMap
              cmes={cmes}
              cmeRelated={cmeRelated}
              setSelectedCme={setSelectedCme}
              selectedCme={cme}
              percentageComplete={percentageComplete}
            />
          </div>

          <div className="relatedAndNotes">
            <div className="relatedsInCme">
              {/* related to Cme */}
              {/* ** */}
              {/* flr */}
              {cmeRelated &&
                FLR &&
                FLR.map((f) => (
                  <div key={f.id} className="rFlr">
                    <div className="flrIdRange">
                      <div className="evtNameId">
                        <div className="iconTag">
                          <img className="smallIcon" src="sunMetrix.svg"></img>
                          <span className="secSubTextii">FLR</span>
                        </div>
                        <h6 className="dId">{f.id}</h6>
                      </div>
                      <span className="range">{f.classType}</span>
                    </div>
                    <div className="pTable">
                      <div className="pRow">
                        <span className="pKey">Peak Time:</span>
                        <p className="pVal">
                          {new Date(f.peak).toLocaleString()}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Begin:</span>
                        <p className="pVal">
                          {new Date(f.start).toLocaleString()}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">End:</span>
                        <p className="pVal">
                          {new Date(f.end).toLocaleString()}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Source Location:</span>
                        <p className="pVal">{f.location}</p>
                      </div>
                      <div className="pRow">
                        <span className="pKey">Active Region:</span>
                        <p className="pVal">{f.region}</p>
                      </div>
                    </div>
                  </div>
                ))}

              {/* gst */}
              {cmeRelated &&
                GST &&
                GST.map((g) => (
                  <div key={g.id} className="rFlr">
                    <div className="flrIdRange">
                      <div className="evtNameId">
                        <div className="iconTag">
                          <img className="smallIcon" src="sunMetrix.svg"></img>
                          <span className="secSubTextii">GST</span>
                        </div>
                        <h6 className="dId">{g.id}</h6>
                      </div>
                      <span className="range">{g.maxKp}</span>
                    </div>
                    <div className="pTable">
                      <div className="pRow">
                        <span className="pKey">Start Time:</span>
                        <p className="pVal">
                          {new Date(g.startTime).toLocaleString()}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Source:</span>
                        <p className="pVal">
                          {new Date(g.source).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

              {/* sep */}
              {cmeRelated &&
                SEP &&
                SEP.map((s) => (
                  <div key={s.id} className="rFlr">
                    <div className="flrIdRange">
                      <div className="evtNameId">
                        <div className="iconTag">
                          <img className="smallIcon" src="sunMetrix.svg"></img>
                          <span className="secSubTextii">SEP</span>
                        </div>
                        <h6 className="dId">{s.id}</h6>
                      </div>
                      <span className="range">{s.maxFlux || "N/A"}</span>
                    </div>
                    <div className="pTable">
                      <div className="pRow">
                        <span className="pKey">Event Time:</span>
                        <p className="pVal">
                          {new Date(s.startTime).toLocaleString()}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Max Flux:</span>
                        <p className="pVal">{s.maxFlux || ""}</p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Max Flux Time:</span>
                        <p className="pVal">
                          {s?.maxFluxTime
                            ? new Date(s.maxFluxTime).toLocaleString()
                            : "N/A"}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Location:</span>
                        <p className="pVal">{s.location}</p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Instruments:</span>
                        <div className="insHold">
                          {s?.instruments?.map((ins, i) => (
                            <p className="iIns" key={i}>
                              {ins?.displayName}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

              {/* ips */}
              {cmeRelated &&
                IPS &&
                IPS.map((i) => (
                  <div key={i.id} className="rFlr">
                    <div className="flrIdRange">
                      <div className="evtNameId">
                        <div className="iconTag">
                          <img className="smallIcon" src="sunMetrix.svg"></img>
                          <span className="secSubTextii">IPS</span>
                        </div>
                        <h6 className="dId">{i.id}</h6>
                      </div>
                    </div>
                    <div className="pTable">
                      <div className="pRow">
                        <span className="pKey">Event Time:</span>
                        <p className="pVal">
                          {new Date(i.eventTime).toLocaleString()}
                        </p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Location:</span>
                        <p className="pVal">{i.location || ""}</p>
                      </div>

                      <div className="pRow">
                        <span className="pKey">Instruments:</span>
                        <div className="insHold">
                          {i?.instruments?.map((ins, i) => (
                            <p className="iIns" key={i}>
                              {ins?.displayName}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            <div className="eventNote">
              <h6 className="noteHead">Event Notes</h6>

              <div className="readAna">
                <div className="readN">
                  <span>{cme.note}</span>
                </div>
                <div className="readN">
                  <h6 className="noteHead">Analytics</h6>
                  <span>{cme.cmeAnalyses[0]?.note}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DonkiCard, CmeList, IndieFlrGis, EachEvent };
