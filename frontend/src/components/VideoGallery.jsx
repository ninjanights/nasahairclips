import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Play,
} from "lucide-react";
import { useFetchVideoOnly } from "../hooks/useFetchVideoOnly";
import { getMediaThumbnail } from "../utils/mediaThumb";
import { useInViewOnce } from "../hooks/useInViewOnce";

function VideoGallery({ getApodIdFromDate, onSubmit }) {
  const [pickAt, setPickAt] = useState("latest");
  const [page, setPage] = useState(0);
  const count = 5;
  const { ref, hasEnteredView } = useInViewOnce();

  const { videos, loading, error, fetchMore } = useFetchVideoOnly({
    count,
    pickAt,
    enabled: hasEnteredView,
  });

  const visibleVideos = videos.slice(page * count, (page + 1) * count);
  const canGoPrev = page > 0;
  const canGoNext = visibleVideos.length === count;

  useEffect(() => {
    setPage(0);
  }, [pickAt]);

  const handleNextPage = async () => {
    if (loading || !canGoNext) return;

    const nextPage = page + 1;
    const neededItems = (nextPage + 1) * count;
    if (videos.length < (nextPage + 1) * count) {
      const fetchedCount = await fetchMore();
      if (!fetchedCount && videos.length < neededItems) return;
    }
    setPage(nextPage);
  };

  return (
    <div className="galleryContainer" ref={ref}>
      <div className="imageGallery videoGallery">
        <div className="pickAtAndGalName">
          <span className="secText">Video Gallery</span>
          <div className="galleryActions">
            <div className="galleryPageBtns">
              <button
                className="galleryPageBtn"
                onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                disabled={!canGoPrev || loading}
                aria-label="Previous video gallery page"
              >
                <ChevronLeft className="galleryPageIcon" />
              </button>
              <button
                className="galleryPageBtn"
                onClick={handleNextPage}
                disabled={!canGoNext || loading}
                aria-label="Next video gallery page"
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

        <div className="videosSec">
          {visibleVideos.map((item) => {
            const { apodId } = getApodIdFromDate(item?.date);
            const thumbnail = getMediaThumbnail(item);

            return (
              <div
                className="eachVideoCard"
                key={item.date}
                onClick={() => onSubmit(item.date)}
              >
                {thumbnail ? (
                  <img
                    className="eachImageItem"
                    src={thumbnail}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="missingVideoThumb">
                    <Film className="missingVideoIcon" />
                  </div>
                )}
                <div className="videoPlayBadge">
                  <Play className="videoPlayIcon" fill="currentColor" />
                </div>
                <div className="eachImageInfo">
                  <div className="infoNameOutSide">
                    <span>{item.title}</span>
                    <ExternalLink className="linkOutSide" />
                  </div>
                  <div className="infoDateId">
                    <span>{item.date?.replaceAll("-", " / ")}</span>
                    <span>{apodId}</span>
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

export { VideoGallery };
