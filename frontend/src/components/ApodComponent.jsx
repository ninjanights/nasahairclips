import React, { useEffect, useState } from "react";
import { DatePicker } from "./DatePicker";
import { IdDatePicker } from "./idDatePicker";
import { RecentlyViewed } from "./RecentlyViewed";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Heart,
  Maximize2,
  X,
} from "lucide-react";

import { addFavHelper, removeFavHelper, getFavHelper } from "../api/auth";
import { useNavigate } from "react-router-dom";

// add fav component
function AddFav({ apodData }) {
  const [isFav, setIsFav] = useState(false);
  const navigate = useNavigate();

  console.log("apodsss", apodData);

  // check if its hearted
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    getFavHelper(token).then((res) => {
      const exists = res.favouriteList?.some(
        (fav) => fav.date === apodData?.date
      );
      setIsFav(exists);
    });
  }, [apodData]);

  const handleHeartWarmth = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth/login");
      return;
    }
    if (isFav) {
      await removeFavHelper(token, { date: apodData?.date });
      setIsFav(false);
    } else {
      await addFavHelper(token, {
        date: apodData?.date,
        title: apodData?.title,
        url:
          apodData?.media_type === "video"
            ? apodData?.url
            : apodData?.thumbnail_url || apodData?.url,
        thumbnail_url: apodData?.thumbnail_url,
        fullUrl: apodData?.fullUrl,
        media_type: apodData?.media_type,
      });
      setIsFav(true);
    }
  };

  return (
    <div className="heartHeld">
      <button
        className="heartBtn"
        onClick={handleHeartWarmth}
        aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
      >
        <Heart
          className={`heart ${isFav ? "hearted" : ""}`}
          fill={isFav ? "currentColor" : "none"}
        />
      </button>
      <span className="heartCondition">
        {isFav ? "Detach from favourites" : "Add to favourites"}
      </span>
    </div>
  );
}

// full screen component
function FullScr({ src, onClose, resolutionSeek, setResolutionSeek }) {
  if (!src) return null;

  return (
    <div className="fullScreenOverlay">
      <div className="closeFullScr">
        <div className="resolutionBtns">
          <span
            className={`resBtns ${resolutionSeek === "low" ? "activeRes" : ""}`}
            onClick={() => {
              setResolutionSeek("low");
            }}
          >
            Low
          </span>
          <span
            className={`resBtns ${
              resolutionSeek === "high" ? "activeRes" : ""
            }`}
            onClick={() => {
              setResolutionSeek("high");
            }}
          >
            High
          </span>
        </div>

        <button
          className="closeBtn"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <X className="closeIcon" />
        </button>
      </div>
      <img src={src} />
    </div>
  );
}

// download Component
function ResolutionDownloadScreen({
  mediaType,
  toDownloadFile,
  title,
  resolutionSeek,
  setResolutionSeek,
  fullReso,
}) {
  const [fullScreen, setFullScreen] = useState(false);
  if (!toDownloadFile) return null;

  return (
    <div className="resDowScr">
      <div className="resolutionToggle">
        <p>{mediaType?.[0]?.toUpperCase() + mediaType?.slice(1)} Resolution:</p>
        <div className="resolutionBtns">
          <span
            className={`resBtns ${resolutionSeek === "low" ? "activeRes" : ""}`}
            onClick={() => {
              setResolutionSeek("low");
            }}
          >
            Low
          </span>
          <span
            className={`resBtns ${
              resolutionSeek === "high" ? "activeRes" : ""
            }`}
            onClick={() => {
              setResolutionSeek("high");
            }}
          >
            High
          </span>
        </div>
      </div>

      <div className="downloadAndFullScr">
        <a
          href={fullReso}
          download={`${title || "image"}.jpg`}
          className="downloadSec"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div>
            {mediaType === "image" ? (
              <p>
                Download {mediaType?.[0]?.toUpperCase() + mediaType?.slice(1)}
              </p>
            ) : (
              <p>Watch {mediaType?.[0]?.toUpperCase() + mediaType?.slice(1)}</p>
            )}

            {/* <p className="secText">{resolution}</p> */}
          </div>
          {mediaType === "image" ? (
            <Download className="icons" />
          ) : (
            <ExternalLink className="icons" />
          )}
        </a>

        {/* Fullscreen button */}
        {mediaType === "image" && (
          <button
            className="fullScreenBtn"
            onClick={() => setFullScreen(true)}
            aria-label="Open fullscreen"
          >
            <Maximize2 className="icons" />
          </button>
        )}
      </div>

      {/* Fullscreen Modal */}
      <FullScr
        src={fullScreen ? toDownloadFile : null}
        onClose={() => setFullScreen(false)}
        resolutionSeek={resolutionSeek}
        setResolutionSeek={setResolutionSeek}
      />
    </div>
  );
}

function ApodComponent({
  apodData,
  apodLoading,
  apodError,
  onSubmit,
  resolutionSeek,
  setResolutionSeek,
  setDateParam,
  setYear,
  setMonth,
  setDay,
  year,
  month,
  day,
  idDisplay,
  // setIdDisplay,
  recentPictures,
}) {
  const [expanded, setExpanded] = useState(true);
  const isFirstApod = apodData?.id === 1;

  console.log(apodData);

  const goPrev = () => {
    if (!apodData?.date) return;
    const current = new Date(apodData.date);
    current.setDate(current.getDate() - 1);
    setDateParam(current.toISOString().split("T")[0]);
  };

  const goNext = () => {
    if (!apodData?.date) return;
    const current = new Date(apodData.date);
    const today = new Date();
    current.setDate(current.getDate() + 1);
    if (current >= today) return;

    setDateParam(current.toISOString().split("T")[0]);
  };

  // console.log(apodData?.date);

  // formatting year-month-day
  const handleSubmit = () => {
    if (year && month !== null && day) {
      const formattedDate = `${year}-${(month + 1)
        .toString()
        .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
      onSubmit(formattedDate);
    }
  };

  return (
    apodData && (
      <div
        className={`apodContainer ${apodLoading ? "apodSectionLoading" : ""}`}
      >
        <div className="apodCard">
          <div className="imgPlusInfo">
            {/* if apod is an image */}
            <div className="nameId">
              <h4>
                <span className="secText">
                  {apodData?.media_type?.[0]?.toUpperCase() +
                    apodData?.media_type?.slice(1)}
                  :
                </span>{" "}
                {apodData?.title}
              </h4>

              <h4>
                <span className="secText">Post No:</span> {idDisplay}
              </h4>
            </div>
            {apodData?.media_type === "image" && apodData?.url && (
              <img
                className="apodPicture"
                src={apodData?.url}
                alt={apodData?.title}
              />
            )}

            {/* if apod is an video */}
            {apodData.media_type === "video" && (
              <iframe
                src={apodData.url}
                title={apodData.title}
                width="100%"
                height="100%"
                allow="encrypted-media"
                allowFullScreen
              ></iframe>
            )}
            {(apodData?.media_type === "other" || !apodData?.url) && (
              <div className="otherMedia">
                <p className="searchFavText">
                  NASA didn't provide today's image/video link here. Click to
                  visit the official APOD site and view the Astronomy Picture of
                  the Day!
                </p>
                <a
                  className="credit"
                  href={`https://apod.nasa.gov/apod`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>NASA Apod</span>
                </a>
              </div>
            )}

            <div className="imageData">
              <ResolutionDownloadScreen
                mediaType={apodData?.media_type}
                toDownloadFile={apodData?.url}
                title={apodData?.title}
                resolutionSeek={resolutionSeek}
                setResolutionSeek={setResolutionSeek}
                fullReso={apodData?.fullUrl}
              />
            </div>

          </div>
        </div>

        <div className="apodControl">
          <div className="credDateDescripCount">
            {apodData?.copyright && (
              <div className="imageDataInfo">
                <h4>
                  <span className="secText">Photography by:</span>{" "}
                  {apodData?.copyright}
                </h4>{" "}
              </div>
            )}

            <div className="explanetionAndCalenderControls">
              <div
                className={`descripCount ${
                  expanded ? "expanded" : "collapsed"
                }`}
              >
                {expanded ? (
                  <p className="explanation explanationCollapsed">
                    <span className="secText">Description: </span>
                    {
                      apodData?.explanation
                        ?.split(" ") // split into words
                        .slice(0, 11) // take first 5
                        .join(" ") // join back into a string
                    }
                    ...
                  </p>
                ) : (
                  <p className="explanation">
                    <span className="secText">Description: </span>
                    {apodData?.explanation}
                  </p>
                )}

                {!expanded && (
                  <h4>
                    <span className="secText">Posted on: </span>
                    {apodData?.date &&
                      new Date(apodData?.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                  </h4>
                )}
                <div className="countTextMoreLessBtn">
                  {!expanded && (
                    <p className="countTexts">
                      {" "}
                      <span className="secText">#</span> {idDisplay}{" "}
                      <span className="secText">/</span> {apodData?.totalCount}
                    </p>
                  )}{" "}
                </div>
                <button
                  className={`expColBtn ${expanded ? "hidden" : "shown"}`}
                  onClick={() => setExpanded((prev) => !prev)}
                >
                  {expanded ? "Seek" : "Hide"}
                </button>
              </div>

              <div className="addFavPlusShareBtn">
                <AddFav apodData={apodData} />
              </div>

              <div className="goNextPrev">
                <button
                  className={`goPrevBtn ${
                    !apodData?.date || isFirstApod ? "disabledBtn" : ""
                  }`}
                  onClick={goPrev}
                  disabled={!apodData?.date || isFirstApod}
                >
                  <ChevronLeft className="btnImg" />
                  <span className="secSubText">Previous Post</span>
                </button>

                {/* today btn */}
                <button
                  className={`todayBtn ${
                    !apodData?.date ||
                    apodData.date === new Date().toISOString().split("T")[0]
                      ? "disabledBtn"
                      : ""
                  }`}
                  onClick={() => {
                    const today = new Date().toISOString().split("T")[0];
                    setDateParam(today);
                    onSubmit(today);
                  }}
                >
                  <span className="secSubText">Return Today</span>
                </button>

                <button
                  className={`goNextBtn ${
                    !apodData?.date ||
                    apodData?.date === new Date().toISOString().split("T")[0]
                      ? "disabledBtn"
                      : ""
                  }`}
                  onClick={goNext}
                  disabled={
                    !apodData?.date ||
                    apodData?.date === new Date().toISOString().split("T")[0]
                  }
                >
                  {" "}
                  <span className="secSubText">Next Post</span>
                  <ChevronRight className="btnImg" />
                </button>
              </div>
            </div>
          </div>

          <div className="idCalenderPicker">
            <div className="calendarSubmitGroup">
              <IdDatePicker
                setDateParam={setDateParam}
                totalCount={apodData?.totalCount}
                setYear={setYear}
                setMonth={setMonth}
                setDay={setDay}
                year={year}
                month={month}
                day={day}
              />

              <DatePicker
                onSubmit={onSubmit}
                setYear={setYear}
                setMonth={setMonth}
                setDay={setDay}
                year={year}
                month={month}
                day={day}
              />
              <div className="btnAndText">
                <h6 className="calBtnText">
                  {day}
                  <span className="secText"> / </span>
                  {month + 1}
                  <span className="secText"> / </span>
                  {year}
                </h6>
                <button className="handleCalendarBtn" onClick={handleSubmit}>
                  See Post{" "}
                </button>
              </div>
            </div>
          </div>

        </div>

        <div className="rVComponentHolder apodRecentFullWidth">
          <h6>Recently viewed posts</h6>
          <div className="rVComponent">
            <RecentlyViewed data={recentPictures} setDateParam={setDateParam} />
          </div>
        </div>
      </div>
    )
  );
}

export { ApodComponent };
