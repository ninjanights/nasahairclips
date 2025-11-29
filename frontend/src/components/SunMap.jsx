import React, { useEffect, useState } from "react";

export default function SunMap({
  cmes,
  cmeRelated,
  selectedCme,
  setSelectedCme,
  percentageComplete,
}) {
  const [showBack, setShowBack] = useState(false);
  const [cme, setCme] = useState([]);
  const [minSpeed, setMinSpeed] = useState(null);
  const [maxSpeed, setMaxSpeed] = useState(null);
  const [radius, setRadius] = useState(120);

  const extractCmeCoords = (cme) => {
    if (cme?.cmeAnalyses?.length > 0) {
      const analyses = cme.cmeAnalyses[0];
      if (analyses.latitude != null && analyses.longitude != null) {
        return {
          lat: analyses.latitude,
          lon: analyses.longitude,
          speed: analyses.speed,
          cmeId: cme.activityID,
        };
      }
    }
    return null;
  };

  // radious clamp
  const pinRadius = (speed, minSize = 12, maxSize = 30) => {
    if (minSpeed === null || maxSpeed === null) {
      return { r: minSize, color: "rgba(255, 225, 0, 0.5)" }; // low
    }

    let color = "rgba(255, 0, 0, 0.5)"; // high

    if (speed <= 400) color = "rgba(255, 225, 0, 0.5)"; // low
    else if (speed < 800) color = "rgba(255, 123, 0, 0.5)"; // mid

    const normalized = (speed - minSpeed) / (maxSpeed - minSpeed);
    const r = minSize + normalized * (maxSize - minSize);

    return { r, color };
  };

  useEffect(() => {
    const cmeArray = cmes
      .map((cme, i) => {
        return extractCmeCoords(cme);
      })
      .filter(Boolean);
    setCme(cmeArray);
  }, [cmes]);

  // max-min speed
  useEffect(() => {
    if (cme?.length > 0) {
      const speeds = cme.map((c) => c.speed).filter((sp) => sp != null);

      if (speeds.length > 0) {
        setMinSpeed(Math.min(...speeds));
        setMaxSpeed(Math.max(...speeds));
      }
    }
  }, [cme]);

  // varius radius
  useEffect(() => {
    function updateRadius() {
      const screenSize = window.innerWidth;
      if (screenSize < 420) {
        setRadius(112);
      } else if (screenSize < 1024) {
        setRadius(140);
      } else {
        setRadius(180);
      }
    }
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return window.removeEventListener("resize", updateRadius);
  }, []);

  const step = 30;
  // Radius of the Sun in px
  const longitudes = Array.from(
    { length: 360 / step + 1 },
    (_, i) => -180 + i * step
  );

  // handle select Cme;
  const handleSelectCme = async (cmeId) => {
    const found = await cmes.find(
      (c) => String(c.activityID) === String(cmeId)
    );
    if (found) {
      setSelectedCme(found);
    } else {
      console.warn(`CME with ID ${cmeId} not found`);
    }
  };

  const frontStorms = cme.filter((p) => p.lon >= -90 && p.lon <= 90).length;
  const backStorms = cme.filter((p) => p.lon <= -90 || p.lon >= 90).length;

  return (
    <div className="sunRoom">
      <span className="readText" style={{ fontWeight: "bold" }}>
        {showBack ? `Far side.` : `Earth facing side.`}
      </span>

      <div className="cmeBio">
        {selectedCme ? (
          <>
            <p>
              <b>Speed:</b> {selectedCme.cmeAnalyses?.[0]?.speed} Km/s
            </p>
            <div>
              <p>
                <b>Latitude:</b>{" "}
                {selectedCme.cmeAnalyses?.[0]?.latitude !== null
                  ? selectedCme.cmeAnalyses?.[0]?.latitude
                  : "N/A"}
                °
              </p>
              <p>
                <b>Longitude:</b>{" "}
                {selectedCme.cmeAnalyses?.[0]?.longitude !== null
                  ? selectedCme.cmeAnalyses?.[0]?.longitude
                  : "N/A"}
                °
              </p>
            </div>
          </>
        ) : (
          <p>Select a CME to see details.</p>
        )}
      </div>

      <svg
        width={radius * 2.5}
        height={radius * 2}
        viewBox={`${-radius - 20} ${-radius - 20} ${radius * 2 + 40} ${
          radius * 2 + 40
        }`}
      >
        {/* Sun Circle */}
        <circle
          cx="0"
          cy="0"
          r={radius}
          fill=" hsl(0, 0%, 8%)"
          stroke=" hsl(0, 0%, 50%)"
          strokeWidth="1"
        />

        {/* Grid Lines */}
        {/* Latitude */}
        {[
          -80, -70, -60, -50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50, 60, 70,
          80,
        ].map((lat) => {
          const rad = (lat * Math.PI) / 180; // convert to radians
          const y = -radius * Math.sin(rad); // spherical projection
          const x = radius * Math.cos(rad);
          return (
            <>
              <line
                key={`lat-${lat}`}
                x1={-x}
                y1={y}
                x2={x}
                y2={y}
                stroke=" hsl(0, 0%, 50%)"
              />
              <text
                x={radius + 30} // a little to the right of line
                y={y + 4} // adjust baseline alignment
                fontSize="10"
                fill="hsl(0, 0%, 70%)"
              >
                {lat}°
              </text>
            </>
          );
        })}

        {/* Longitude */}
        {/* Longitude lines */}

        {longitudes
          .filter((lon) => {
            if (!showBack) return lon >= -90 && lon <= 90;
            return lon <= -90 || lon >= 90;
          })
          .map((lon, i) => {
            const radLon = (lon * Math.PI) / 180;
            let path = "";
            for (let lat = -90; lat <= 90; lat += 5) {
              const radLat = (lat * Math.PI) / 180;
              const x = radius * Math.cos(radLat) * Math.sin(radLon);
              const y = -radius * Math.sin(radLat);
              path += `${lat === -90 ? "M" : "L"} ${x} ${y} `;
            }
            const xText = radius * Math.cos(0) * Math.sin(radLon);
            const yText = 0;

            return (
              <g key={`lon-${i}`}>
                <path d={path} stroke=" hsl(0, 0%, 50%)" fill="none" />
                <text
                  x={xText}
                  y={yText - 5}
                  fontSize="10"
                  fill="hsl(0, 0%, 70%)"
                  textAnchor="middle"
                >
                  {Math.abs(lon) === 180 ? "±180°" : `${lon}°`}
                </text>
              </g>
            );
          })}

        {/* pin */}
        {cme
          .filter((p) => {
            if (!showBack) return p.lon >= -90 && p.lon <= 90;
            return p.lon <= -90 || p.lon >= 90;
          })
          .map((p, i) => {
            const latPin = (p.lat * Math.PI) / 180;
            const lonPin = (p.lon * Math.PI) / 180;
            const x = radius * Math.cos(latPin) * Math.sin(lonPin);
            const y = -radius * Math.sin(latPin);
            const { r, color } = pinRadius(p.speed);

            const isSelected = selectedCme?.activityID === p.cmeId;
            const circumference = 2 * Math.PI * (r + 1);
            const dash = (percentageComplete / 100) * circumference;

            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill={color}
                  onClick={() => handleSelectCme(p.cmeId)}
                  style={{ cursor: "pointer" }}
                ></circle>

                {isSelected && (
                  <g>
                    <circle
                      cx={x}
                      cy={y}
                      r={r + 1}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.5)"
                      strokeWidth={2}
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference - dash}
                      transform={`rotate(-90 ${x} ${y})`}
                      style={{
                        transition: "stroke-dashoffset 1s ease-out",
                      }}
                    >
                      {" "}
                    </circle>
                  </g>
                )}

                <text
                  x={x - 6}
                  y={y - 1}
                  fontSize={8}
                  fill="black"
                  pointerEvents="none"
                >
                  {p.lat}°
                </text>
                <text
                  x={x - 6}
                  y={y + 7}
                  fontSize={8}
                  fill="black"
                  pointerEvents="none"
                >
                  {p.lon}°
                </text>
              </g>
            );
          })}
      </svg>
      <div className="readAndBtn">
        <span className="readText">
          {showBack
            ? `${frontStorms} storms in Earth facing side`
            : `${backStorms} storms in far side`}
        </span>

        <button
          className="toggleBtn"
          onClick={() => setShowBack((prev) => !prev)}
          style={{ marginBottom: "10px" }}
        >
          {showBack ? "See near side" : "See far side"}
        </button>
      </div>
    </div>
  );
}
