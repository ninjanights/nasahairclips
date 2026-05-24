import React, { useEffect, useState } from "react";
import { useFetchImgOnly } from "../hooks/useFetchImgOnly";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { getMediaThumbnail } from "../utils/mediaThumb";
import { useInViewOnce } from "../hooks/useInViewOnce";

function ImageGallery({ getApodIdFromDate, onSubmit }) {
  const [pickAt, setPickAt] = useState("latest");
  const [page, setPage] = useState(0);
  const count = 10;
  const { ref, hasEnteredView } = useInViewOnce();

  const { images, loading, error, fetchMore } = useFetchImgOnly({
    count,
    pickAt,
    enabled: hasEnteredView,
  });

  const visibleImages = images.slice(page * count, (page + 1) * count);
  const canGoPrev = page > 0;
  const canGoNext = visibleImages.length === count;

  useEffect(() => {
    setPage(0);
  }, [pickAt]);

  const handleNextPage = async () => {
    if (loading || !canGoNext) return;

    const nextPage = page + 1;
    const neededItems = (nextPage + 1) * count;
    if (images.length < (nextPage + 1) * count) {
      const fetchedCount = await fetchMore();
      if (!fetchedCount && images.length < neededItems) return;
    }
    setPage(nextPage);
  };

  return (
    <div className="galleryContainer" ref={ref}>
      <div className="imageGallery">
        <div className="pickAtAndGalName">
          <span className="secText">Image Gallery</span>
          <div className="galleryActions">
            <div className="galleryPageBtns">
              <button
                className="galleryPageBtn"
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                disabled={!canGoPrev || loading}
                aria-label="Previous gallery page"
              >
                <ChevronLeft className="galleryPageIcon" />
              </button>
              <button
                className="galleryPageBtn"
                onClick={handleNextPage}
                disabled={!canGoNext || loading}
                aria-label="Next gallery page"
              >
                <ChevronRight className="galleryPageIcon" />
              </button>
            </div>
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
        </div>
        {loading && <div className="loadingLine galleryLoadingLine" />}
        {error && <span className="galleryError">{error.message}</span>}

        <div className="imagesSec">
          {visibleImages &&
            Array.isArray(visibleImages) &&
            visibleImages.map((item) => {
              const { apodId } = getApodIdFromDate(item?.date);

              return (
                <div
                  className="eachImageCard"
                  key={item.date}
                  onClick={() => onSubmit(item.date)}
                >
                  <img
                    className="eachImageItem"
                    src={getMediaThumbnail(item)}
                    alt={item.title}
                    width="80px"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="eachImageInfo">
                    <div className="infoNameOutSide">
                      {" "}
                      <span> {item.title}</span>{" "}
                      <ExternalLink className="linkOutSide" />{" "}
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
      </div>
    </div>
  );
}

export { ImageGallery };
