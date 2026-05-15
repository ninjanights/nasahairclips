import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { deleteAccHelper } from "../api/auth";
import { useSpaceDashboard } from "../context/SpaceDashboardContext";

function NavBar({ usernameLocal, setUserNameLocal, favCount, theme, setTheme }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLetterMenu, setShowLetterMenu] = useState(false);
  const [emailSub, setEmailSub] = useState(false);
  const [deletePass, setDeletePass] = useState("");
  const [deleteMessage, setDeleteMessage] = useState("");
  const [showDeleteForm, setShowDeleteForm] = useState(false);

  const { fetchDashboardData } = useSpaceDashboard();

  // click logout
  const handleLogOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setUserNameLocal(null);
    navigate("/apod");
  };

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const toggleusermenu = () => {
    setShowUserMenu((prev) => !prev);
    setShowLetterMenu(false);
  };

  const pageTitles = {
    "/nasahairclips": "Objects from NASA",
    "/apod": "Picture of the Day",
    "/newsdashboard": "Sun's Mood",
    "/favourites": "Favourites",
    "/letters": "Letters",
    "/auth/login": "Hello World",
    "/auth/signup": "Hello World",
  };

  const pageTitle =
    pageTitles[location.pathname] ||
    (location.pathname.startsWith("/auth") ? "Account" : "Objects from NASA");

  // click sub un sub
  const toggleEmailSub = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/auth/login");

    const endpoint = emailSub ? "unsubscribe" : "subscribe";
    try {
      const res = await fetch(`/api/subscription/${endpoint}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        setEmailSub(!emailSub);
      }
    } catch (e) {
      console.error(e.message);
    }
  };

  useEffect(() => {
    if (deleteMessage) {
      const timer = setTimeout(() => setDeleteMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [deleteMessage]);

  // handle dlt acc
  const handleDeleteAcc = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/auth/login");

    if (!deletePass.trim()) {
      setDeleteMessage("Plsease enter your password");
      return;
    }

    try {
      const res = await deleteAccHelper(deletePass);
      if (res.success) {
        setDeleteMessage(res.message);
        localStorage.clear();
        setUserNameLocal(null);
        navigate("/apod");
      } else {
        setDeleteMessage(res.message || res.error || "Account deletion failed");
      }
    } catch (e) {
      setDeleteMessage(e.message);
    }
  };

  return (
    <nav className="navbarCard">
      <NavLink to="/nasahairclips" className="navBrandBlock">
        <img src="/lineNasa.svg" alt="NASA" className="navNasaMark" />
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
        {usernameLocal ? (
          <div className="navProfileArea">
            <div className="profileSec">
              <NavLink
                to="/favourites"
                end
                className={({ isActive }) => (isActive ? "navlinkActive" : "")}
              >
                Favourites
              </NavLink>

              <NavLink
                to="/letters"
                end
                className={({ isActive }) => (isActive ? "navlinkActive" : "")}
              >
                Letters
              </NavLink>

              {showLetterMenu && (
                <div
                  className="letterMenuCard"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button onClick={toggleEmailSub}>
                    {emailSub ? "Unsubscribe" : "Subscribe"}
                  </button>
                </div>
              )}
              <img
                src={"/profileIcon1.svg"}
                className="profileIcon"
                onClick={toggleusermenu}
              ></img>

              {showUserMenu && (
                <div
                  className="userMenuCard"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    onClick={() => setShowUserMenu((prev) => !prev)}
                    className="closeMenuBtn"
                    src="/closeSvg.svg"
                  ></img>

                  <h4 className="userName">@{usernameLocal}</h4>

                  <button
                    className="userFav"
                    onClick={() => navigate("/favourites")}
                  >
                    Favourites
                    <span
                      className="secText"
                      onClick={() => navigate("/favourites")}
                    >
                      {favCount}
                    </span>
                  </button>

                  <button
                    className="userSub"
                    onClick={() => navigate("/letters")}
                  >
                    Letter
                  </button>

                  <button className="userLogOut" onClick={handleLogOut}>
                    Log out
                  </button>

                  {/* delete form */}

                  <button
                    className="userDlt"
                    onClick={() => {
                      setShowDeleteForm((prev) => !prev);
                    }}
                  >
                    Delete Account
                  </button>

                  <div className="deleteSec">
                    {showDeleteForm && (
                      <div className="deleteForm">
                        {deleteMessage && (
                          <span className="deleteMsg">{deleteMessage}</span>
                        )}
                        <input
                          className="userDltInput"
                          type="password"
                          placeholder="Please enter password"
                          value={deletePass}
                          onChange={(e) => {
                            setDeletePass(e.target.value);
                          }}
                        />{" "}
                        <button
                          className="confirmDlt"
                          onClick={handleDeleteAcc}
                        >
                          Confirm Delete
                        </button>
                        <span className="searchFavText">
                          We'll keep a space for you in our galaxy.
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <button className="logoutNavBtn nitem" onClick={handleLogOut}>
                Log Out
              </button>
            </div>
          </div>
        ) : (
          <div className="profileSec">
            <Link to="/auth/signup">Sign Up</Link>
            <span className="loginNav">
              <Link to="/auth/login">Log In</Link>
            </span>
          </div>
        )}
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
