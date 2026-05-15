import {
  BrowserRouter as Router,
  NavLink,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";

import { useApod } from "./hooks/useApod";
import { useEffect, useState } from "react";
import { NavBar } from "./components/NavBar";
import Apod from "./pages/Apod.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import FavouritesPage from "./pages/FavouritesPage.jsx";
import NewsDashboard from "./pages/NewsDashboard.jsx";
import Letters from "./pages/Letters.jsx";
import Home from "./pages/Home.jsx";

function App() {
  const [usernameLocal, setUserNameLocal] = useState(null);
  const [favCount, setFavCount] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });
  const [apodPictureData, setApodPictureData] = useState({
    by: "",
    url: "",
    title: "",
    date: "",
  });
  const [resolutionSeek, setResolutionSeek] = useState("low");
  const [dateParam, setDateParam] = useState(
    new Date().toISOString().slice(0, 10)
  );
  // handle date submit
  const handleDateSubmit = (anyDate) => {
    setDateParam(anyDate);
  };

  useEffect(() => {
    const storedUserName = localStorage.getItem("username");
    if (storedUserName) {
      setUserNameLocal(storedUserName);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  //***** */
  const { apodData, loading, error, getApodIdFromDate } = useApod({
    dateParam,
    resolutionSeek,
  });
  //
  useEffect(() => {
    if (apodData) {
      const apodby = apodData?.copyright;
      const apodurl = apodData?.url;
      const apodtitle = apodData?.title;
      const date = apodData?.date;
      setApodPictureData({
        by: apodby,
        url: apodurl,
        title: apodtitle,
        date: date,
      });
    }
  }, [apodData]);

  return (
    <Router>
      <NavBar
        usernameLocal={usernameLocal}
        setUserNameLocal={setUserNameLocal}
        favCount={favCount}
        theme={theme}
        setTheme={setTheme}
      />

      <Routes>
        <Route path="/" element={<Navigate to="/nasahairclips" replace />} />

        <Route
          path="/nasahairclips"
          element={
            <Home
              apodPictureData={apodPictureData}
              usernameLocal={usernameLocal}
            />
          }
        ></Route>

        <Route
          path="/apod"
          element={
            <Apod
              handleDateSubmit={handleDateSubmit}
              setDateParam={setDateParam}
              getApodIdFromDate={getApodIdFromDate}
              resolutionSeek={resolutionSeek}
              setResolutionSeek={setResolutionSeek}
              apodData={apodData}
              apodLoading={loading}
            />
          }
        />

        <Route
          path="/letters"
          element={<Letters usernameLocal={usernameLocal} />}
        />

        <Route path="/newsdashboard" element={<NewsDashboard />} />

        <Route
          path="/auth/:type"
          element={<AuthPage setUserNameLocal={setUserNameLocal} />}
        />
        <Route
          path="/favourites"
          element={
            <FavouritesPage
              usernameLocal={usernameLocal}
              setFavCount={setFavCount}
              setDateParam={setDateParam}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
