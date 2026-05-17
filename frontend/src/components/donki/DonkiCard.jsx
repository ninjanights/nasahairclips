import React, { useState, useEffect } from "react";
import {
  Activity,
  Clock,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Flame,
  Gauge,
  Magnet,
  MapPin,
  Radar,
  RadioTower,
  Sun,
  Telescope,
  Zap,
} from "lucide-react";
import "./cme.css";
import SunMap from "../SunMap";

function DonkiEventIcon({ type }) {
  const Icon =
    type === "CME"
      ? Sun
      : type === "FLR"
      ? Flame
      : type === "GST"
      ? Magnet
      : type === "SEP"
      ? Zap
      : type === "IPS"
      ? RadioTower
      : Activity;

  return <Icon className="smallIcon" />;
}

function formatShortDateTime(value) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getDonkiEventDate(value) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getDonkiEventTime(value) {
  if (!value) return "N/A";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getEventNumber(id, type) {
  if (!id) return "N/A";
  const match = id.match(new RegExp(`${type}-(\\d+)`));
  return match ? `#${match[1]}` : id.split("T").pop() || id;
}

function getInstrumentNames(instruments) {
  const names =
    instruments
      ?.map((ins) => ins?.displayName)
      .filter(Boolean)
      .slice(0, 2)
      .join(", ") || "N/A";

  return instruments?.length > 2 ? `${names} +${instruments.length - 2}` : names;
}

function RelatedEventCard({ event }) {
  return (
    <div className="rFlr relatedEventCard">
      <div className="separatedEventHead">
        <div className="separatedEventTitle">
          <DonkiEventIcon type={event.type} />
          <div>
            <h6 className="separatedEventName">
              {event.type} {event.eventNo}
            </h6>
            <span className="pVal">{event.title}</span>
          </div>
        </div>
        <div className="separatedMetric">
          <span>{event.metricLabel}</span>
          <strong>{event.metric}</strong>
        </div>
      </div>

      <div className="separatedWhen">
        <Clock className="cmeFactIcon" />
        <span>{event.date}</span>
        <strong>{event.time}</strong>
      </div>

      <div className="separatedFacts">
        {event.facts.map((fact) => {
          const FactIcon = fact.icon;

          return (
            <div className="separatedFact" key={fact.label}>
              <FactIcon className="cmeFactIcon" />
              <span className="pKey">{fact.label}</span>
              <span className="pVal">{fact.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CmeFact({ icon: Icon, label, value, subValue }) {
  return (
    <div className="cmeFact">
      <Icon className="cmeFactIcon" />
      <div className="cmeFactText">
        <span className="boxText">{label}</span>
        <strong>{value || "N/A"}</strong>
        {subValue && <span className="smallSpan">{subValue}</span>}
      </div>
    </div>
  );
}

function EachEvent({ evt, load, err, evtType }) {
  console.log("evetn", evt);

  if (load) return;
  if (err) return <p style={{ color: "red" }}>{err}</p>;
  if (!evt || evt.length === 0)
    return (
      <p style={{ color: "var(--color-text-muted)" }}>
        Theres no {evtType} in last 30 days.
      </p>
    );

  const titles = {
    GST: "Geomagnetic Storms",
    SEP: "Solar Energetic Particles",
    IPS: "Interplanetary Shocks",
  };

  const cards = evt.map((item) => {
    if (evtType === "GST") {
      const kpIndex = item.allKpIndex?.[0]?.kpIndex ?? "N/A";
      return {
        id: item.gstID,
        eventNo: getEventNumber(item.gstID, "GST"),
        typeLabel: "GST",
        title: "Magnetic field disturbance",
        metricLabel: "KP",
        metric: kpIndex,
        date: getDonkiEventDate(item.startTime),
        time: getDonkiEventTime(item.startTime),
        facts: [
          {
            icon: Magnet,
            label: "Storm",
            value:
              kpIndex === "N/A"
                ? "N/A"
                : Number(kpIndex) >= 6
                ? "Strong"
                : "Moderate",
          },
          {
            icon: Telescope,
            label: "Source",
            value: item.allKpIndex?.[0]?.source || "N/A",
          },
        ],
      };
    }

    if (evtType === "SEP") {
      return {
        id: item.sepID,
        eventNo: getEventNumber(item.sepID, "SEP"),
        typeLabel: "SEP",
        title: "High energy particles",
        metricLabel: "Flux",
        metric: item.maxFlux || "N/A",
        date: getDonkiEventDate(item.eventTime),
        time: getDonkiEventTime(item.eventTime),
        facts: [
          {
            icon: Clock,
            label: "Peak",
            value: formatShortDateTime(item.maxFluxTime),
          },
          { icon: MapPin, label: "Location", value: item.location || "N/A" },
          {
            icon: Telescope,
            label: "Seen by",
            value: getInstrumentNames(item.instruments),
          },
        ],
      };
    }

    return {
      id: item.activityID,
      eventNo: getEventNumber(item.activityID, "IPS"),
      typeLabel: "IPS",
      title: "Solar wind shock",
      metricLabel: "Event",
      metric: "Shock",
      date: getDonkiEventDate(item.eventTime),
      time: getDonkiEventTime(item.eventTime),
      facts: [
        { icon: MapPin, label: "Location", value: item.location || "N/A" },
        {
          icon: Telescope,
          label: "Seen by",
          value: getInstrumentNames(item.instruments),
        },
      ],
    };
  });

  return (
    <div className="eachEvtCardsBox">
      <div className="eachEvtCards">
        <h6 className="eachTitle">{titles[evtType]}</h6>
        <div className="cardR">
          {cards.map((item) => (
            <div key={item.id} className="eachEvtCard separatedEventCard">
              <div className="separatedEventHead">
                <div className="separatedEventTitle">
                  <DonkiEventIcon type={evtType} />
                  <div>
                    <h6 className="separatedEventName">
                      {item.typeLabel} {item.eventNo}
                    </h6>
                    <span className="pVal">{item.title}</span>
                  </div>
                </div>
                <div className="separatedMetric">
                  <span>{item.metricLabel}</span>
                  <strong>{item.metric}</strong>
                </div>
              </div>

              <div className="separatedWhen">
                <Clock className="cmeFactIcon" />
                <span>{item.date}</span>
                <strong>{item.time}</strong>
              </div>

              <div className="separatedFacts">
                {item.facts.map((fact) => {
                  const FactIcon = fact.icon;

                  return (
                    <div className="separatedFact" key={fact.label}>
                      <FactIcon className="cmeFactIcon" />
                      <span className="pKey">{fact.label}</span>
                      <span className="pVal">{fact.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function IndieSection({ type, title, description, events, open, onToggle }) {
  if (!events || events.length === 0) return null;

  return (
    <div className="flrSec indieEventGroup">
      <button className="tBtnAndDes indieEventToggle" onClick={onToggle}>
        <div className="countAndSeek indieEventIntro">
          <div className="iconTag">
            <DonkiEventIcon type={type} />
            <span className="secSubTextii">{type}</span>
          </div>
          <div className="indieEventCopy">
            <div className="eventTitleCount">
              <h6>{title}</h6>
              <span className="eventCount">{events.length}</span>
            </div>
            <p className="iItemDes">{description}</p>
          </div>
        </div>
        <div className="countAndSeek">
          {open ? (
            <ChevronUp className="noteToggleIcon" />
          ) : (
            <ChevronDown className="noteToggleIcon" />
          )}
        </div>
      </button>

      {open && (
        <div className="flrCardsHolder indieCardsGrid">
          {events.map((event) => (
            <IndieEventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

function IndieEventCard({ event }) {
  return (
    <div className="rFlrs indieEventCard">
      <div className="separatedEventHead">
        <div className="separatedEventTitle">
          <DonkiEventIcon type={event.type} />
          <div>
            <h6 className="separatedEventName">
              {event.type} {event.eventNo}
            </h6>
            <span className="pVal">{event.title}</span>
          </div>
        </div>
        <div className="separatedMetric">
          <span>{event.metricLabel}</span>
          <strong>{event.metric}</strong>
        </div>
      </div>

      <div className="separatedWhen">
        <Clock className="cmeFactIcon" />
        <span>{event.date}</span>
        <strong>{event.time}</strong>
      </div>

      <div className="separatedFacts">
        {event.facts.map((fact) => {
          const FactIcon = fact.icon;

          return (
            <div className="separatedFact" key={fact.label}>
              <FactIcon className="cmeFactIcon" />
              <span className="pKey">{fact.label}</span>
              <span className="pVal">{fact.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IndieFlrGis({ flr, sep, gst, ips }) {
  const [showIFlr, setShowIflr] = useState(false);
  const [showIGst, setShowIGst] = useState(false);
  const [showISep, setShowISep] = useState(false);
  const [showIIps, setShowIIps] = useState(false);

  return flr.length === 0 &&
    sep.length === 0 &&
    gst.length === 0 &&
    ips.length === 0 ? (
    <p className="emptyValText">No independent FLR, GST, SEP, IPS are there.</p>
  ) : (
    <div className="indieRack">
      <IndieSection
        type="FLR"
        title="Solar Flares"
        description="Standalone bursts of solar radiation with class, peak, source, and active region."
        events={(flr || []).map((f) => ({
          id: f.flrID,
          type: "FLR",
          eventNo: getEventNumber(f.flrID, "FLR"),
          title: "Solar flare",
          metricLabel: "Class",
          metric: f.classType || "N/A",
          date: getDonkiEventDate(f.peakTime),
          time: getDonkiEventTime(f.peakTime),
          facts: [
            { icon: Clock, label: "Begin", value: formatShortDateTime(f.beginTime) },
            { icon: MapPin, label: "Source", value: f.sourceLocation || "N/A" },
            { icon: Crosshair, label: "Region", value: f.activeRegionNum || "N/A" },
          ],
        }))}
        open={showIFlr}
        onToggle={() => setShowIflr((p) => !p)}
      />

      <IndieSection
        type="GST"
        title="Geomagnetic Storms"
        description="Standalone disturbances in Earth's magnetic field, summarized by KP index and source."
        events={(gst || []).map((g) => {
          const maxKp =
            g.allKpIndex?.length > 0
              ? Math.max(...g.allKpIndex.map((k) => k.kpIndex))
              : "N/A";

          return {
            id: g.gstID,
            type: "GST",
            eventNo: getEventNumber(g.gstID, "GST"),
            title: "Magnetic field disturbance",
            metricLabel: "KP",
            metric: maxKp,
            date: getDonkiEventDate(g.startTime),
            time: getDonkiEventTime(g.startTime),
            facts: [
              {
                icon: Magnet,
                label: "Storm",
                value:
                  maxKp === "N/A" ? "N/A" : Number(maxKp) >= 6 ? "Strong" : "Moderate",
              },
              {
                icon: Telescope,
                label: "Source",
                value: g.allKpIndex?.[0]?.source || "N/A",
              },
            ],
          };
        })}
        open={showIGst}
        onToggle={() => setShowIGst((p) => !p)}
      />

      <IndieSection
        type="SEP"
        title="Solar Energetic Particles"
        description="Standalone particle events with flux, peak, location, and observing instruments."
        events={(sep || []).map((s) => ({
          id: s.sepID,
          type: "SEP",
          eventNo: getEventNumber(s.sepID, "SEP"),
          title: "High energy particles",
          metricLabel: "Flux",
          metric: s.maxFlux || "N/A",
          date: getDonkiEventDate(s.eventTime),
          time: getDonkiEventTime(s.eventTime),
          facts: [
            { icon: Clock, label: "Peak", value: formatShortDateTime(s.maxFluxTime) },
            { icon: MapPin, label: "Location", value: s.location || "N/A" },
            { icon: Telescope, label: "Seen by", value: getInstrumentNames(s.instruments) },
          ],
        }))}
        open={showISep}
        onToggle={() => setShowISep((p) => !p)}
      />

      <IndieSection
        type="IPS"
        title="Interplanetary Shocks"
        description="Standalone solar wind shock fronts with event time, location, and observing instruments."
        events={(ips || []).map((i) => ({
          id: i.activityID,
          type: "IPS",
          eventNo: getEventNumber(i.activityID, "IPS"),
          title: "Solar wind shock",
          metricLabel: "Event",
          metric: "Shock",
          date: getDonkiEventDate(i.eventTime),
          time: getDonkiEventTime(i.eventTime),
          facts: [
            { icon: MapPin, label: "Location", value: i.location || "N/A" },
            { icon: Telescope, label: "Seen by", value: getInstrumentNames(i.instruments) },
          ],
        }))}
        open={showIIps}
        onToggle={() => setShowIIps((p) => !p)}
      />
    </div>
  );
}

function CmeList({ cme, isSelected, onSelect }) {
  const cmeDate = cme.startTime || cme.activityID?.split("-CME-")[0];
  const formattedDay = cmeDate
    ? new Date(cmeDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      })
    : "N/A";
  const speed = cme.cmeAnalyses?.[0]?.speed ?? "N/A";

  return (
    <div
      className={`donkiCardList ${isSelected ? "selectedList" : ""}`}
      onClick={onSelect}
    >
      <DonkiEventIcon type="CME" />
      <span className="cmeMiniDay">{formattedDay}</span>
      <span className="cmeMiniSpeed">{speed} Km/s</span>
    </div>
  );
}

function DonkiCard({ cme, cmeRelated, cmes, setSelectedCme }) {
  // console.log("rolllllls", cmes);
  const [showNotes, setShowNotes] = useState(false);
  const [cmePage, setCmePage] = useState(0);
  const cmesPerPage = 5;
  const cmePageCount = Math.max(1, Math.ceil(cmes.length / cmesPerPage));
  const pagedCmes = cmes.slice(
    cmePage * cmesPerPage,
    (cmePage + 1) * cmesPerPage
  );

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

  const readableStart = formatShortDateTime(cme.startTime);
  const cmeNumber = cme.activityID?.split("-CME-")[1] || "001";
  const cmeSpeed = cme.cmeAnalyses[0].speed;
  const cmeSpeedColor =
    cmeSpeed < 400
      ? "var(--color-accent)"
      : cmeSpeed <= 800
      ? "#b7892d"
      : "#d94b4b";
  const sourceLocation = cme.sourceLocation || "Not provided";
  const activeRegion =
    cme.activeRegionNum !== null ? `AR ${cme.activeRegionNum}` : "No active region";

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
  const relatedCards = [
    ...(FLR || []).map((f) => ({
      type: "FLR",
      id: f.id,
      eventNo: getEventNumber(f.id, "FLR"),
      title: "Linked solar flare",
      metricLabel: "Class",
      metric: f.classType || "N/A",
      date: getDonkiEventDate(f.peak),
      time: getDonkiEventTime(f.peak),
      facts: [
        {
          icon: Clock,
          label: "Window",
          value: `${formatShortDateTime(f.start)} - ${formatShortDateTime(
            f.end
          )}`,
        },
        { icon: MapPin, label: "Source", value: f.location || "N/A" },
        { icon: Crosshair, label: "Region", value: f.region || "N/A" },
      ],
    })),
    ...(GST || []).map((g) => ({
      type: "GST",
      id: g.id,
      eventNo: getEventNumber(g.id, "GST"),
      title: "Linked geomagnetic storm",
      metricLabel: "KP",
      metric: g.maxKp || "N/A",
      date: getDonkiEventDate(g.startTime),
      time: getDonkiEventTime(g.startTime),
      facts: [
        {
          icon: Magnet,
          label: "Storm",
          value:
            g.maxKp === "N/A" ? "N/A" : Number(g.maxKp) >= 6 ? "Strong" : "Moderate",
        },
        { icon: Telescope, label: "Source", value: g.source || "N/A" },
      ],
    })),
    ...(SEP || []).map((s) => ({
      type: "SEP",
      id: s.id,
      eventNo: getEventNumber(s.id, "SEP"),
      title: "Linked particle event",
      metricLabel: "Flux",
      metric: s.maxFlux || "N/A",
      date: getDonkiEventDate(s.start),
      time: getDonkiEventTime(s.start),
      facts: [
        { icon: Clock, label: "Peak", value: formatShortDateTime(s.maxFluxTime) },
        { icon: MapPin, label: "Location", value: s.location || "N/A" },
        {
          icon: Telescope,
          label: "Seen by",
          value: getInstrumentNames(s.instruments),
        },
      ],
    })),
    ...(IPS || []).map((i) => ({
      type: "IPS",
      id: i.id,
      eventNo: getEventNumber(i.id, "IPS"),
      title: "Linked solar wind shock",
      metricLabel: "Event",
      metric: "Shock",
      date: getDonkiEventDate(i.eventTime),
      time: getDonkiEventTime(i.eventTime),
      facts: [
        { icon: MapPin, label: "Location", value: i.location || "N/A" },
        {
          icon: Telescope,
          label: "Seen by",
          value: getInstrumentNames(i.instruments),
        },
      ],
    })),
  ];

  return (
    <div className="dashContWrapper">
      <div className="dashContainer">
        <div className="cmeAndRelatedHolder">
          <div className="sunHolder">
            <SunMap
              cmes={cmes}
              setSelectedCme={setSelectedCme}
              selectedCme={cme}
            />

            <div className="cmeInlineDeck">
              <div className="cardsDeck">
                {pagedCmes.map((item) => (
                  <CmeList
                    key={item.activityID}
                    cme={item}
                    isSelected={cme?.activityID === item.activityID}
                    onSelect={() => setSelectedCme(item)}
                  />
                ))}
              </div>

              {cmes.length > cmesPerPage && (
                <div className="cmePager">
                  <button
                    className="cmePagerBtn"
                    disabled={cmePage === 0}
                    onClick={() =>
                      setCmePage((page) => Math.max(0, page - 1))
                    }
                  >
                    Prev
                  </button>
                  <span className="cmePagerText">
                    {cmePage + 1} / {cmePageCount}
                  </span>
                  <button
                    className="cmePagerBtn"
                    disabled={cmePage >= cmePageCount - 1}
                    onClick={() =>
                      setCmePage((page) =>
                        Math.min(cmePageCount - 1, page + 1)
                      )
                    }
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="eachCmeCard" key={cme.activityID}>
            {/* time and date */}
            <div className="headings">
              <div className="evtNameId">
                <div className="iconTag">
                  <DonkiEventIcon type="CME" />
                  <span className="secSubTextii">CME</span>
                </div>

                <div className="cmeHeaderText">
                  <h6 className="dId">Coronal Mass Ejection</h6>
                  <span className="smallSpan">
                    {readableStart} · Event {cmeNumber}
                  </span>
                </div>
              </div>
              <p className="listSpeed listSpeedSmall">
                <span className="tagSpeed" style={{ color: cmeSpeedColor }}>
                  {cmeSpeed}
                </span>{" "}
                Km/s
              </p>
            </div>
            {/* earth travel time */}
            <div className="etaEarth">
              <div className="etaHead">
                <Radar className="cmeFactIcon" />
                <h6 className="boxText">Travel time to Earth</h6>
              </div>

              <div className="etaComplete">
                <p className="smallSpan">
                  Arrival estimate <span>{arrivalTime}</span>
                </p>
                <p className="smallSpan">
                  Progress <span className="midSpan"> {percentageComplete}%</span>
                </p>
              </div>
              <div className="progressBar">
                <div
                  className="progressFill"
                  style={{ width: `${percentageComplete}%` }}
                ></div>
              </div>
            </div>

            <div className="cmeDetailGroups">
              <div className="cmeInfoBoxes">
                <CmeFact icon={Clock} label="Started" value={readableStart} />
                <CmeFact
                  icon={MapPin}
                  label="Source"
                  value={sourceLocation}
                  subValue={activeRegion}
                />
                <CmeFact
                  icon={Gauge}
                  label="Speed"
                  value={`${cme.cmeAnalyses[0].speed} Km/s`}
                />
                <CmeFact
                  icon={Crosshair}
                  label="Spread"
                  value={`${cme.cmeAnalyses[0].halfAngle}°`}
                  subValue={typeMap[cme.cmeAnalyses[0].type]}
                />
              </div>

              <div className="analysisBox">
                <div className="analysisHead">
                  <Crosshair className="cmeFactIcon" />
                  <h4 className="boxText">Analysis</h4>
                </div>
                <div className="analysisFacts">
                  <span>
                    <small>Lat</small>
                    <strong>
                      {cme.cmeAnalyses[0].latitude !== null
                        ? `${cme.cmeAnalyses[0].latitude}°`
                        : "N/A"}
                    </strong>
                  </span>
                  <span>
                    <small>Lon</small>
                    <strong>
                      {cme.cmeAnalyses[0].longitude !== null
                        ? `${cme.cmeAnalyses[0].longitude}°`
                        : "N/A"}
                    </strong>
                  </span>
                  <span>
                    <small>Best fit</small>
                    <strong>
                      {cme.cmeAnalyses[0].isMostAccurate === true
                        ? "Yes"
                        : "No"}
                    </strong>
                  </span>
                  <span>
                    <small>Level</small>
                    <strong>{cme.cmeAnalyses[0].levelOfData}</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="observingInstruments">
              <div className="instTitle">
                <Telescope className="cmeFactIcon" />
                <h6 className="instHead">Observing Instruments</h6>
              </div>
              <div className="instHolder">
                {cme.instruments.map((ins, i) => (
                  <span className="eachInst" key={i}>
                    {ins.displayName}
                  </span>
                ))}
              </div>
            </div>

            <div className="eventNote">
              <button
                className="noteToggleBtn"
                onClick={() => setShowNotes((prev) => !prev)}
                type="button"
              >
                <span>Event Notes & Analytics</span>
                {showNotes ? (
                  <ChevronUp className="noteToggleIcon" />
                ) : (
                  <ChevronDown className="noteToggleIcon" />
                )}
              </button>

              {showNotes && (
                <div className="readAna">
                  <div className="readN">
                    <h6 className="noteHead">Event Notes</h6>
                    <span>{cme.note}</span>
                  </div>
                  <div className="readN">
                    <h6 className="noteHead">Analytics</h6>
                    <span>{cme.cmeAnalyses[0]?.note}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {relatedCards.length > 0 ? (
          <div className="relatedAndNotes">
            <div className="relatedSectionHead">
              <Activity className="cmeFactIcon" />
              <h6 className="boxText">Linked Events</h6>
            </div>
            <div className="relatedsInCme">
              {relatedCards.map((event) => (
                <RelatedEventCard
                  key={`${event.type}-${event.id}`}
                  event={event}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="noLinkedEvents">
            <Activity className="cmeFactIcon" />
            <span>No linked events for this CME.</span>
          </div>
        )}
      </div>
    </div>
  );
}

export { DonkiCard, CmeList, IndieFlrGis, EachEvent, DonkiEventIcon };
