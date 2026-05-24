import React from "react";
import { useNavigate } from "react-router-dom";
import { VideoFallbackThumb } from "../components/VideoFallbackThumb";
import { getMediaThumbnail } from "../utils/mediaThumb";
import { publicAsset } from "../constants/assets";

function Home({ apodPictureData }) {
  const navigate = useNavigate();

  return (
    <div className="homeCards">
        {/* apod */}
        <div className="cardApod">
          <div className="sideA">
            <div className="aa" onClick={() => navigate("/apod")}>
              <h3 className="cardFor">Astronomy Picture of the Day</h3>
              <p className="cardRead">
                A daily window into the dark: search a date, wander the archive,
                and keep the frames that feel like starlight.
              </p>
              <div className="cardForFlav">
                <h4>Access</h4>
                <div className="flavs">
                  <span>Search Apod </span>
                  <span>Gallery</span>
                </div>
              </div>
            </div>
            <span className="cardForC">
              <a className="credit" href="https://api.nasa.gov/" target="_blank">
                NASA Open APIs
              </a>
            </span>
          </div>
          <div className="sideB" onClick={() => navigate("/apod")}>
            <h4 className="picName">{apodPictureData?.title}</h4>
            <span className="picBy">{apodPictureData?.by}</span>
            <div className="imgWrapper" style={{ width: "140px" }}>
              {apodPictureData?.media_type === "video" &&
              !getMediaThumbnail(apodPictureData) ? (
                <VideoFallbackThumb />
              ) : apodPictureData?.media_type === "other" ||
                !getMediaThumbnail(apodPictureData) ? (
                <VideoFallbackThumb type="unknown" />
              ) : (
                <img src={getMediaThumbnail(apodPictureData)}></img>
              )}
            </div>
            <span className="picBy">
              {apodPictureData?.date.replaceAll("-", "/")}
            </span>
          </div>
        </div>

        {/* events */}
        <div className="cardEvents">
          <div className="sideA">
            <div className="aa" onClick={() => navigate("/newsdashboard")}>
              <h3 className="cardFor">Space Events</h3>
              <p className="cardRead">
                Track the Sun in motion: flares, storms, particles, and CMEs
                unfolding across a living sky.
              </p>
              <div className="cardForFlav">
                <h4>Sun's Mood</h4>
                <div className="flavs">
                  <span>CME</span>
                  <span>FLR</span>
                  <span>GST</span>
                  <span>SEP</span>
                  <span>IPS</span>
                </div>
              </div>
            </div>
            <span className="cardForC">
              <a className="credit" href="https://api.nasa.gov/" target="_blank">
                NASA Open APIs
              </a>
            </span>
          </div>
          <div className="sideB" onClick={() => navigate("/newsdashboard")}>
            <img className="cardIcon" src={publicAsset("sunCalm.svg")}></img>
          </div>
        </div>
    </div>
  );
}

export default Home;
