import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  signupHelper,
  loginHelper,
  helpSendOtp,
  helpEmailAvailability,
  helpUsernameAvailability,
} from "../api/auth";
import "./AuthPage.css";
import OtpForm from "../components/OtpForm";

function AuthPage({ setUserNameLocal }) {
  const { type } = useParams();
  const navigate = useNavigate();

  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [authType, setAuthType] = useState(type || "login");
  const [message, setMessage] = useState("");
  const [showOtpForm, setShowOtpForm] = useState(false);

  const [usernameAvailable, setUsernameAvailable] = useState(true);
  const [emailAvailable, setEmailAvailable] = useState(true);
  const [arcGlowPoint, setArcGlowPoint] = useState({ x: 50, y: 38 });

  const authArcPath = "M -2 38 Q 50 -18 102 38";

  useEffect(() => {
    setAuthType(type === "signup" ? "signup" : "login");
    setShowOtpForm(false);
    setMessage("");
  }, [type]);

  const handleArcGlowMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const t = Math.min(Math.max((x + 2) / 104, 0), 1);
    const arcY = (1 - t) ** 2 * 38 + 2 * (1 - t) * t * -18 + t ** 2 * 38;

    setArcGlowPoint({
      x,
      y: arcY,
    });
  };

  // for 3 sec debounce - username
  useEffect(() => {
    if (authType !== "signup" || !username.trim()) return;
    const timer = setTimeout(async () => {
      const res = await helpUsernameAvailability(username);
      setUsernameAvailable(res.available);
      if (!res.available) setMessage("Username already exists");
    }, 3000);
    return () => clearTimeout(timer);
  }, [username, authType]);

  // for 3 sec debounce - email
  useEffect(() => {
    if (authType !== "signup" || !email.trim()) return;
    const timer = setTimeout(async () => {
      const res = await helpEmailAvailability(email);
      setEmailAvailable(res.available);
      if (!res.available) setMessage("Email already exists");
    }, 3000);
    return () => clearTimeout(timer);
  }, [email, authType]);

  // handles signup / login
  const handleAuth = async () => {
    let res;

    if (authType === "signup") {
      if (!usernameAvailable || !emailAvailable) {
        setMessage("Please choose a different username or email");
        return;
      }
      const sendRes = await helpSendOtp({ email });
      setMessage(sendRes.message || sendRes.error || "");

      if (sendRes.success) {
        setShowOtpForm(true);
      }
    } else {
      res = await loginHelper({ email, password });

      if (res?.token) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("username", res.user.username);
        setUserNameLocal(res.user.username);

        navigate("/apod");
      }
    }
    if (res) setMessage(res.message || res.error || "");
  };

  // clear time
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // show OTP form if we in verification insted
  if (showOtpForm) {
    return (
      <OtpForm
        email={email}
        username={username}
        password={password}
        onVerified={async () => {
          try {
            const signupRes = await signupHelper({ username, email, password });
            setMessage(signupRes.message || signupRes.error || "");
            if (signupRes.success) {
              setShowOtpForm(false);
              navigate("/apod");
            }
          } catch (e) {
            setMessage(signupRes.message || "");
          }
        }}
      />
    );
  }

  return (
    <div className="authPage" onMouseMove={handleArcGlowMove}>
      <svg
        className="authArcLine"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="authArcSegmentGradient"
            x1={arcGlowPoint.x - 16}
            y1={arcGlowPoint.y}
            x2={arcGlowPoint.x + 16}
            y2={arcGlowPoint.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="var(--color-auth-arc-glow-core)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path className="authArcBase" d={authArcPath} />
        <path className="authArcSegment" d={authArcPath} />
      </svg>
      <div className="bothContainer">
        <div className="wallContainer">
          <img className="signupLogo" src="/swStuff.svg"></img>
          <h2>Objects from NASA</h2>
        </div>

        <div className="authContainer">
          <h3 className="slHeader">
            {authType === "signup" ? "Sign up" : "Log in"}
          </h3>

          <div className="authSwitchText">
            {authType === "login" ? (
              <p className="hasAcc">
                Don't have an account?{" "}
                <span
                  className="authLink"
                  onClick={() => navigate("/auth/signup")}
                >
                  Sign Up
                </span>
              </p>
            ) : (
              <p className="hasAcc">
                Already have an account?{" "}
                <span
                  className="authLink"
                  onClick={() => navigate("/auth/login")}
                >
                  Log In
                </span>
              </p>
            )}
          </div>

          {message && <p className="authMessage">{message}</p>}
          {/*  form */}
          {authType === "signup" && (
            <input
              className="inpBox"
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />
          )}
          <input
            className="inpBox"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="inpBox"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="otpbtns"
            style={{ marginTop: "12px" }}
            onClick={handleAuth}
          >
            {authType === "signup" ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
