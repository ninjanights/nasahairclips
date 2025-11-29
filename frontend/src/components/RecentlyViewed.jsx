import React from "react";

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
            {pic.media_type === "other" || !pic.url ? (
              <span className="unknownMedia">Unknown Media Type</span>
            ) : (
              <img src={pic.url || "d"}></img>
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
