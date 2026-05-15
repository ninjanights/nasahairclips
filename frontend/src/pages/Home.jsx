import React from "react";
import { useNavigate } from "react-router-dom";

function Home({ apodPictureData, usernameLocal }) {
  const navigate = useNavigate();

  return (
    <div className="homeCards">
        {/* apod */}
        <div className="cardApod">
          <div className="sideA">
            <div className="aa" onClick={() => navigate("/apod")}>
              <h3 className="cardFor">Astronomy Picture of the Day</h3>
              <p className="cardRead">
                Step into the cosmos with NASA's Picture of the Day. Search by
                date, stumble upon random wonders, or simply admire today's
                celestial highlight. Ready for liftoff? Heart your favorites and
                start your own little galaxy of memories.
              </p>
              <div className="cardForFlav">
                <h4>Access</h4>
                <div className="flavs">
                  <span>Search Apod </span>
                  <span>Heart Favourites</span>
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
              {apodPictureData?.url ? (
                <img src={apodPictureData?.url}></img>
              ) : (
                <span className="unknownMedia">Unknown media type</span>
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
                Space isn't always still. Solar flares ignite, geomagnetic
                storms ripple, and CMEs blossom across a living globe. Explore
                the Sun's tempests in motion.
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
            <img className="cardIcon" src="sunCalm.svg"></img>
          </div>
        </div>

        {/* join */}
        <div className="cardJoin">
          <div className="sideA">
            <div
              className="aa"
              onClick={() => navigate(usernameLocal ? "/apod" : "/auth/login")}
            >
              <h3 className="cardFor">Join us</h3>
              <p className="cardRead">
                Join us, heart the cosmos, keep your own starry collection, and
                wake up to a space picture in your inbox every day.
              </p>
              <div className="cardForFlav">
                <h4>Unlock</h4>
                <div className="flavs">
                  <span>Favourites</span>
                  <span>Apod Letters</span>
                </div>
              </div>
            </div>
            <span className="cardForC">
              <a className="credit" href="https://api.nasa.gov/" target="_blank">
                NASA Open APIs
              </a>
            </span>
          </div>
          <div
            className="sideB"
            onClick={() => navigate(usernameLocal ? "/apod" : "/auth/login")}
          >
            <img className="cardIcon" src="/swStuff.svg"></img>
          </div>
        </div>
    </div>
  );
}

export default Home;
