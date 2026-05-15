import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFavHelper, getFavHelper, removeFavHelper } from "../api/auth";
import {
  FileQuestion,
  Film,
  Heart,
  ImageIcon,
  RefreshCw,
  Video,
} from "lucide-react";
import { getMediaThumbnail } from "../utils/mediaThumb";

function FavouritesPage({ usernameLocal, setDateParam, setFavCount }) {
  const [favouritesArr, setFavouritesArr] = useState([]);
  const [unheartedDates, setUnheartedDates] = useState(new Set());
  const navigate = useNavigate();

  const fetchFavs = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth/login");
      return;
    }
    try {
      const data = await getFavHelper(token);
      setFavouritesArr(data.favouriteList || []);
      setUnheartedDates(new Set());
    } catch (e) {
      console.log(e.message);
    }
  };

  useEffect(() => {
    fetchFavs();
  }, []);

  const handleUnheart = async (favDate) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth/login");
      return;
    }
    try {
      await removeFavHelper(token, favDate);
      setUnheartedDates((prev) => new Set(prev).add(favDate?.date));
    } catch (e) {
      console.log("failed to unheart", e.message);
    }
  };

  const handleAddHeart = async (favDate) => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth/login");
      return;
    }
    try {
      await addFavHelper(token, favDate);
      setUnheartedDates((prev) => {
        const updated = new Set(prev);
        updated.delete(favDate?.date);
        return updated;
      });
    } catch (e) {
      console.log("failed to reheart", e.message);
    }
  };

  useEffect(() => {
    if (Array.isArray(favouritesArr)) {
      setFavCount(favouritesArr.length - unheartedDates.size);
    }
  }, [favouritesArr, unheartedDates, setFavCount]);

  const MediaIcon = ({ type }) => {
    if (type === "image") return <ImageIcon className="medType" />;
    if (type === "video") return <Video className="medType" />;
    return <FileQuestion className="medType" />;
  };

  return (
    <div className="favouriteListPage">
      <div className="favlistBanner">
        <div className="favHeadingAndCount">
          <h2 className="userFavTag">
            <span>@{usernameLocal}</span>'s favourites
          </h2>
          <h4 className="favCount">
            {favouritesArr.length - unheartedDates.size}
          </h4>
        </div>
        <h4 className="refreshFavBtn" onClick={fetchFavs}>
          <RefreshCw className="refreshFavIcon" />
          Refresh
        </h4>
      </div>

      <div className="favListCard">
        <ul className="favList">
          {favouritesArr.map((fav, i) => (
            <li key={i} className="eachFav">
              <div
                className="imgWrapper"
                onClick={() => {
                  setDateParam(fav.date);
                  navigate("/apod");
                }}
              >
                {fav.media_type === "video" && !getMediaThumbnail(fav) ? (
                  <div className="missingVideoThumb">
                    <Film className="missingVideoIcon" />
                  </div>
                ) : fav.media_type !== "other" && getMediaThumbnail(fav) ? (
                  <img
                    src={getMediaThumbnail(fav)}
                    alt={fav.title || fav.media_type}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="unknownMedia">Unknown media type</span>
                )}
              </div>
              <div className="titFType">
                <h4 className="eachFavTitle">{fav.title}</h4>

                <MediaIcon type={fav.media_type} />
              </div>
              <div className="eachFavInfo">
                <div>
                  <span className="secSubText">
                    {" "}
                    {fav.date.replaceAll("-", " / ")}
                  </span>
                </div>

                <button
                  className="heartBtn"
                  onClick={() =>
                    unheartedDates.has(fav.date)
                      ? handleAddHeart(fav)
                      : handleUnheart(fav)
                  }
                >
                  <Heart
                    className={`heartImg ${
                      unheartedDates.has(fav.date) ? "" : "hearted"
                    }`}
                    fill={
                      unheartedDates.has(fav.date) ? "none" : "currentColor"
                    }
                  />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <span className="searchFavText">
        {" "}
        Ready for liftoff? Explore the cosmos and heart your next favorite space
        picture.
      </span>
      <button className="searchFavBtn" onClick={() => navigate("/apod")}>
        Objects from NASA
      </button>
    </div>
  );
}

export default FavouritesPage;
