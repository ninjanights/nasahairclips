// import { useApod } from "../hooks/useApod";
import { useEffect, useState } from "react";
import { ApodComponent } from "../components/ApodComponent";
import { ImageGallery } from "../components/ImageGallery";
import { VideoGallery } from "../components/VideoGallery";
import { useRecentPictures } from "../hooks/useRecentPictures";

const apikey = "O4Mt4YJux79o8Yqqk0V1UjsBQmnDa8ap7ExxMx9q";

function Apod({
  handleDateSubmit,
  apodData,
  setResolutionSeek,
  setDateParam,
  getApodIdFromDate,
  resolutionSeek,
  apodLoading,
}) {
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [day, setDay] = useState(null);
  // default year month day
  useEffect(() => {
    const today = new Date();
    setYear(today.getFullYear());
    setMonth(today.getMonth());
    setDay(today.getDate());
  }, []);

  const { recentPictures, addRecentPicture } = useRecentPictures();

  const [idDisplay, setIdDisplay] = useState(null);

  useEffect(() => {
    if (apodData) {
      const apodIdData = apodData?.id;
      setIdDisplay(apodIdData);
    }
  }, [apodData]);

  useEffect(() => {
    if (
      apodData &&
      (!recentPictures.length || recentPictures[0].date !== apodData.date)
    ) {
      addRecentPicture({
        title: apodData?.title,
        date: apodData?.date,
        url:
          apodData?.media_type === "video" ? apodData?.url : apodData?.fullUrl,
        thumbnail_url: apodData?.thumbnail_url,
        fullUrl: apodData?.fullUrl,
        id: apodData?.id,
        media_type: apodData?.media_type,
      });
    }
  }, [apodData, addRecentPicture, recentPictures]);

  return (
    <div className="apodPage">
      {apodLoading && !apodData && (
        <div className="apodContainer apodSectionLoading apodLoadingShell">
          <div className="apodCard apodLoadingPlaceholder"></div>
          <div className="apodControl apodLoadingPlaceholder"></div>
        </div>
      )}
      {apodData && (
        <ApodComponent
          apodData={apodData}
          apodLoading={apodLoading}
          resolutionSeek={resolutionSeek}
          setResolutionSeek={setResolutionSeek}
          onSubmit={handleDateSubmit}
          setDateParam={setDateParam}
          setYear={setYear}
          setMonth={setMonth}
          setDay={setDay}
          year={year}
          month={month}
          day={day}
          idDisplay={idDisplay}
          recentPictures={recentPictures}
        />
      )}
      <ImageGallery
        apiKey={apikey}
        getApodIdFromDate={getApodIdFromDate}
        onSubmit={handleDateSubmit}
      />
      <VideoGallery
        apiKey={apikey}
        getApodIdFromDate={getApodIdFromDate}
        onSubmit={handleDateSubmit}
      />
    </div>
  );
}

export default Apod;
