import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";

import { useApod } from "./hooks/useApod";
import { useEffect, useState } from "react";
import { NavBar } from "./components/NavBar";
import AppFooter from "./components/AppFooter.jsx";
import Apod from "./pages/Apod.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import NewsDashboard from "./pages/NewsDashboard.jsx";
import Home from "./pages/Home.jsx";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });
  const [apodPictureData, setApodPictureData] = useState({
    by: "",
    url: "",
    thumbnail_url: "",
    fullUrl: "",
    title: "",
    date: "",
    media_type: "",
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
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme = theme;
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
        thumbnail_url: apodData?.thumbnail_url,
        fullUrl: apodData?.fullUrl,
        title: apodtitle,
        date: date,
        media_type: apodData?.media_type,
      });
    }
  }, [apodData]);

  return (
    <Router>
      <NavBar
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

        <Route path="/newsdashboard" element={<NewsDashboard />} />

        <Route path="/continue" element={<AuthPage />} />
      </Routes>
      <AppFooter />
    </Router>
  );
}

export default App;
