import { useState } from "react";
import "./AuthPage.css";
import { publicAsset } from "../constants/assets";

function AuthPage() {
  const [arcGlowPoint, setArcGlowPoint] = useState({ x: 50, y: 10 });

  const authArcPath = "M -2 38 Q 50 -18 102 38";

  const handleArcGlowMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const t = Math.min(Math.max((x + 2) / 104, 0), 1);
    const arcY = (1 - t) ** 2 * 38 + 2 * (1 - t) * t * -18 + t ** 2 * 38;

    setArcGlowPoint({
      x,
      y: arcY,
    });
  };

  return (
    <div className="authPage" onMouseMove={handleArcGlowMove}>
      <svg
        className="authArcLine"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="authArcSegmentGradient"
            x1={arcGlowPoint.x - 16}
            y1={arcGlowPoint.y}
            x2={arcGlowPoint.x + 16}
            y2={arcGlowPoint.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#00dcc0" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path className="authArcBase" d={authArcPath} />
        <path className="authArcSegment" d={authArcPath} />
      </svg>
      <div className="bothContainer">
        <div className="wallContainer">
          <img className="continueLogo" src={publicAsset("swStuff.svg")}></img>
          <h2>Objects from NASA</h2>
        </div>

        <div className="authContainer">
          <div className="continueCredits">
            <span className="continueNasaCredit">
              <img src={publicAsset("lineNasa.svg")} alt="NASA" />
              <span>All rights reserved. NASA imagery and data acknowledged.</span>
            </span>
            <span className="continueCreditDot" aria-hidden="true">
              ·
            </span>
            <span className="continueCreditItem">
              <span>Imagery and Data</span>
              <strong>NASA Open APIs</strong>
            </span>
            <span className="continueCreditDot" aria-hidden="true">
              ·
            </span>
            <span className="continueCreditItem">
              <span>Source stream</span>
              <a href="https://api.nasa.gov/" target="_blank" rel="noreferrer">
                api.nasa.gov
              </a>
            </span>
            <span className="continueCreditDot" aria-hidden="true">
              ·
            </span>
            <a
              className="continueGithub"
              href="https://github.com/ninjanights"
              target="_blank"
              rel="noreferrer"
            >
              <span>ninjanights</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                role="img"
              >
                <path d="M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.86 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.9c-2.78.62-3.36-1.22-3.36-1.22-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.33 9.33 0 0 1 12 6.94c.85 0 1.7.12 2.5.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.8c0 .27.18.59.69.49A10.16 10.16 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
