import { Link, useLocation, NavLink } from "react-router-dom";
import { FileText, Moon, Sun } from "lucide-react";
import { useSpaceDashboard } from "../context/useSpaceDashboard";
import { publicAsset } from "../constants/assets";

function NavBar({ theme, setTheme }) {
  const location = useLocation();

  const { fetchDashboardData } = useSpaceDashboard();

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const pageTitles = {
    "/nasahairclips": "Objects from NASA",
    "/apod": "Picture of the Day",
    "/newsdashboard": "Sun's Mood",
    "/continue": "Hello World",
  };

  const pageTitle =
    pageTitles[location.pathname] || "Objects from NASA";

  return (
    <nav className="navbarCard">
      <NavLink to="/nasahairclips" className="navBrandBlock">
        <img src={publicAsset("lineNasa.svg")} alt="NASA" className="navNasaMark" />
        <span className="navBrandText">
          <span className="navBrandName">NASA Hair Clips</span>
          <span className="navPageName">{pageTitle}</span>
        </span>
      </NavLink>

      <div className="navCenterLinks" aria-label="Primary navigation">
        <NavLink
          to="/apod"
          className={({ isActive }) =>
            isActive ? "navPill navlinkActive" : "navPill"
          }
        >
          Gallery
        </NavLink>

        <NavLink
          to="/newsdashboard"
          onClick={() => fetchDashboardData()}
          className={({ isActive }) =>
            isActive ? "navPill navlinkActive" : "navPill"
          }
        >
          Events
        </NavLink>
      </div>

      <div className="navLinks navActionLinks">
        <div className="profileSec">
          <span className="continueNav">
            <Link to="/continue" aria-label="Continue">
              <FileText className="continueNavIcon" aria-hidden="true" />
            </Link>
          </span>
        </div>
        <button
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          className="navThemeBtn"
          onClick={toggleTheme}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          type="button"
        >
          {theme === "dark" ? (
            <Sun
              size={18}
              color="var(--color-text)"
              fill="var(--color-text)"
              strokeWidth={1.8}
            />
          ) : (
            <Moon
              size={18}
              color="var(--color-text)"
              fill="var(--color-text)"
              strokeWidth={1.8}
            />
          )}
        </button>
      </div>
    </nav>
  );
}

export { NavBar };
