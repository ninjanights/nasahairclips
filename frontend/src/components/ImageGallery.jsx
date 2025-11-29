import React, { useEffect, useState } from "react";
import { useFetchImgOnly } from "../hooks/useFetchImgOnly";

function ImageGallery({ apiKey, getApodIdFromDate, onSubmit }) {
  const [pickAt, setPickAt] = useState("random");
  const count = 18;

  const { images, loading, error, fetchMore } = useFetchImgOnly({
    count,
    apiKey,
    pickAt,
  });

  if (loading && images.length === 0) return <span>Loading...</span>;
  if (error) return <span>{error.message}</span>;

  return (
    <div className="galleryContainer">
      <div className="imageGallery">
        <div className="pickAtAndGalName">
          <span className="secText">Image Gallery</span>
          <div className="setPickAt">
            <span
              className={`eachPickAt ${
                pickAt === "latest" ? "activePickAt" : ""
              }`}
              onClick={() => setPickAt("latest")}
            >
              Latest
            </span>
            <span
              className={`eachPickAt ${
                pickAt === "oldest" ? "activePickAt" : ""
              }`}
              onClick={() => setPickAt("oldest")}
            >
              Oldest
            </span>
            <span
              className={`eachPickAt ${
                pickAt === "random" ? "activePickAt" : ""
              }`}
              onClick={() => setPickAt("random")}
            >
              Random
            </span>
          </div>
        </div>

        <div className="imagesSec">
          {images &&
            Array.isArray(images) &&
            images.map((item) => {
              const { apodId } = getApodIdFromDate(item?.date);

              return (
                <div
                  className="eachImageCard"
                  key={item.date}
                  onClick={() => onSubmit(item.date)}
                >
                  <img
                    className="eachImageItem"
                    src={item.url}
                    width="80px"
                  ></img>
                  <div className="eachImageInfo">
                    <div className="infoNameOutSide">
                      {" "}
                      <span> {item.title}</span>{" "}
                      <img
                        className="linkOutSide"
                        src={"/linkOutSide.svg"}
                      ></img>{" "}
                    </div>
                    <div className="infoDateId">
                      <span>{item.date?.replaceAll("-", " / ")}</span>
                      <span>{apodId}</span>{" "}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
        <button onClick={() => fetchMore(pickAt)} disabled={loading}>
          {loading ? "loading..." : "Load More Images"}
        </button>
      </div>
    </div>
  );
}

export { ImageGallery };
