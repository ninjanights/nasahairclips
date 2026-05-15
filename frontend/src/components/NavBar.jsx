import { useEffect, useState } from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { deleteAccHelper } from "../api/auth";
import { useSpaceDashboard } from "../context/SpaceDashboardContext";

function NavBar({ usernameLocal, setUserNameLocal, favCount, theme, setTheme }) {
  const navigate = useNavigate();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLetterMenu, setShowLetterMenu] = useState(false);
  const [emailSub, setEmailSub] = useState(false);
  const [deletePass, setDeletePass] = useState("");
  const [deleteMessage, setDeleteMessage] = useState("");
  const [showDeleteForm, setShowDeleteForm] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const {
    donkiDataCtx,
    nasaTechDataCtx,
    spaceXDataCtx,
    loading,
    error,
    fetchDashboardData,
  } = useSpaceDashboard();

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
      setDeleteSuccess(false);
    }

    try {
      const res = await deleteAccHelper(deletePass);
      if (res.success) {
        setDeleteMessage(res.message);
        setDeleteSuccess(true);
        localStorage.clear();
        setUserNameLocal(null);
        navigate("/apod");
      } else {
        setDeleteMessage(res.message || res.error || "Account deletion failed");
      }
    } catch (e) {
      setDeleteMessage(e.message);
      setDeleteSuccess(false);
    }
  };

  return (
    <nav className="navbarCard">
      <ul className="logoSideNavLinks">
        <li className="mainLogo nitem">
          <NavLink
            to="/nasahairclips"
            className={({ isActive }) =>
              isActive ? "navlinkActive" : "navLink"
            }
          >
            NASA Hair Clips
          </NavLink>
        </li>
      </ul>

      <ul className="navLinks">
        <div className="navProfileArea">
          <li className="profileSec nitem">
            <NavLink
              to="/apod"
              className={({ isActive }) =>
                isActive ? "navlinkActive" : "navLink"
              }
            >
              Picture of the Day
            </NavLink>
          </li>

          <li className="profileSec nitem">
            <NavLink
              to="/newsdashboard"
              onClick={fetchDashboardData}
              className={({ isActive }) =>
                isActive ? "navlinkActive" : "navLink"
              }
            >
              Events
            </NavLink>
          </li>
        </div>
      </ul>

      <ul className="navLinks">
        {usernameLocal ? (
          <div className="navProfileArea">
            <li className="profileSec">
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
                Log out
              </button>
            </li>
          </div>
        ) : (
          <div className="profileSec">
            <li>
              <Link to="/auth/signup">Sign Up</Link>
            </li>
            <li className="loginNav">
              <Link to="/auth/login">Log In</Link>
            </li>
          </div>
        )}
        <li>
          <button
            aria-label={`Switch to ${
              theme === "dark" ? "light" : "dark"
            } theme`}
            className="inline-flex shrink-0 translate-y-[1px] cursor-pointer items-center justify-center whitespace-nowrap border-0 bg-transparent p-0 align-middle leading-none outline-none"
            onClick={toggleTheme}
            style={{
              appearance: "none",
              WebkitAppearance: "none",
              background: "transparent",
              border: "none",
              boxShadow: "none",
              lineHeight: 0,
              outline: "none",
            }}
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
        </li>
      </ul>
    </nav>
  );
}

export { NavBar };
