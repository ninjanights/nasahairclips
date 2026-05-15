import React from "react";
import { Film } from "lucide-react";
import { getMediaThumbnail } from "../utils/mediaThumb";

function RecentlyViewed({ data, setDateParam }) {
  console.log("dataa", data);
  return (
    data &&
    data.map((pic, i) => (
      <div key={i} className="RVList">
        <div
          key={i}
          className="eachRVCard"
          onClick={() => {
            setDateParam(pic.date);
          }}
        >
          <div className="imgWrapper">
            {pic.media_type === "video" && !getMediaThumbnail(pic) ? (
              <div className="missingVideoThumb">
                <Film className="missingVideoIcon" />
              </div>
            ) : pic.media_type === "other" || !getMediaThumbnail(pic) ? (
              <span className="unknownMedia">Unknown Media Type</span>
            ) : (
              <img
                src={getMediaThumbnail(pic)}
                alt={pic.title || pic.date}
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
          <span className="secSubText">{`${pic?.date.replaceAll(
            "-",
            " / "
          )}`}</span>
        </div>
      </div>
    ))
  );
}

export { RecentlyViewed };
