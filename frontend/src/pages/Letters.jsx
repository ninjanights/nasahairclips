import React, { useState, useEffect } from "react";
import {
  sendLetterOtpHelper,
  verifyLetterOtpHelper,
  subscribeLetterHelper,
  unsubscribeLetterHelper,
  getLetterInfoHelper,
} from "../services/letterService";
import { useNavigate } from "react-router-dom";

const Spinner = () => <div className="spinner"></div>;

function Letters({ usernameLocal }) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const [isVerified, setIsVerified] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [userSubInfo, setUserSubInfo] = useState(null);
  const [emailCount, setEmailCount] = useState(null);

  const [LoadingL, setLoadingL] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const [messageL, setMessageL] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLetterStatus = async () => {
      try {
        setLoadingL(true);
        const res = await getLetterInfoHelper(token);
        if (res.data.success) {
          setEmail(res.data.user.email);
          setIsVerified(res.data.user.isVerified);
          setSubscribed(res.data.user.subscribed);
          setUserSubInfo(res.data.user.subscribedAt);
          setEmailCount(res.data.user.emailCount);
        } else {
          setMessageL(res.data.message);
        }
      } catch (e) {
        console.log("Error fetching letter status:", e.message);
        setMessageL("Failed to load letter status.");
      } finally {
        setLoadingL(false);
      }
    };
    if (token) {
      fetchLetterStatus();
    }
  }, [subscribed, token]);
  // **

  // 1. send OTP
  const handleSendOtp = async () => {
    try {
      const res = await sendLetterOtpHelper(email);
      setOtpSent(true);
      setMessageL(res.data.message);
    } catch (e) {
      console.log(e.message);
      setMessageL(e.message);
    }
  };

  // go-back to edit email
  // 2. go back to edit email
  const handleBackToEmail = () => {
    setOtpSent(false);
    setMessageL("");
  };

  // 2. verify OTP
  const handleVerifyOtp = async () => {
    try {
      const res = await verifyLetterOtpHelper(email, otp);
      if (res.data.success) {
        setIsVerified(true);
        setMessageL(res.data.message);
      } else {
        setMessageL(res.data.message);
      }
    } catch (e) {
      setMessageL(e.message);
    }
  };

  // 3. sub letter
  const handleSubscribeLetter = async () => {
    try {
      setLoadingL(true);
      const res = await subscribeLetterHelper(token);
      if (res.data.success) {
        setSubscribed(true);

        setMessageL(res.message);
      } else {
        setMessageL(res.message);
      }
    } catch (e) {
      setMessageL(e.message);
    } finally {
      setLoadingL(false);
    }
  };

  // 3. un-sub letter
  const handleUnsubscribeLetter = async () => {
    try {
      setLoadingL(true);
      const res = await unsubscribeLetterHelper(token);
      if (res.data.success) {
        setSubscribed(false);
        setMessageL(res.data.message);
      } else {
        setMessageL(res.data.message);
      }
    } catch (e) {
      setMessageL(e.message);
    } finally {
      setLoadingL(false);
    }
  };

  // case 1 -> no token
  if (!token) {
    return (
      <div className="authContainer">
        <p>Login to receive letters</p>
        <button className="otpbtns" onClick={() => navigate("/auth/login")}>
          Log in
        </button>
      </div>
    );
  }

  // case 2 -> Verified
  if (isVerified) {
    return (
      <div className="subbedAndInfo">
        <div className="subToggleCard">
          <img src="yellowoffroad.svg" style={{ height: "90px" }}></img>
          {LoadingL && <Spinner />}
          {subscribed ? (
            <div className="messageAndBtn">
              <h2 className="userFavTag"> {`@${usernameLocal}`} </h2>
              <h4>You're subscribed to our letters.</h4>
              <p className="subInfo">
                By staying subscribed, you'll continue receiving our curated
                letters directly in your inbox. These include updates, insights,
                and special content we prepare for our community. You can
                unsubscribe anytime, and we'll immediately stop sending you
                further emails - no hidden conditions.
              </p>
              <button
                className="subBtn unSub"
                onClick={handleUnsubscribeLetter}
              >
                Unsubscribe
              </button>
            </div>
          ) : (
            <div className="messageAndBtn">
              <h4>You're not subscribed yet.</h4>
              <p className="subInfo">
                Subscribing means you agree to receive occasional letters from
                us. We'll only use your verified email for sending these updates
                and will never share it with anyone else. You can unsubscribe
                whenever you wish, and your choice will be respected instantly.
              </p>
              <button className="subBtn sub" onClick={handleSubscribeLetter}>
                Subscribe
              </button>
            </div>
          )}
        </div>

        {/* // case 3 -> verified + subbed + user info */}
        {isVerified && subscribed && userSubInfo && (
          <div className="emailStat">
            <p>
              You're here since: {new Date(userSubInfo).toLocaleDateString()}
            </p>
            <p>Emails sent: {emailCount}</p>
          </div>
        )}
      </div>
    );
  }

  // case 4 -> logged in but not Verified for Letter.
  if (!isVerified) {
    return (
      <div className="subbedAndInfo">
        <p className="subInfo">
          Each dawn brings a new window to the universe - subscribe to receive
          NASA's Astronomy Picture of the Day, a daily note of wonder waiting in
          your inbox.
        </p>

        <h4>Verify your email to subscribe.</h4>

        {!otpSent ? (
          <div className="inpAndBtn">
            <input
              className="inpBox"
              type="email"
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            ></input>
            <button className="otpbtns" onClick={handleSendOtp}>
              Send OTP
            </button>
          </div>
        ) : (
          <div className="otpMessage">
            <span className="backArrow" onClick={handleBackToEmail}>
              ←
            </span>
            <p>{messageL}</p>
          </div>
        )}

        <div className="inpAndBtn">
          <input
            className="inpBox"
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value);
            }}
          ></input>

          <button className="otpbtns" onClick={handleVerifyOtp}>
            Verify OTP
          </button>
        </div>
        <p>{messageL}</p>
      </div>
    );
  }

  // case 4 ->
}

export default Letters;
