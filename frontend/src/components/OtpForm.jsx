import React, { useState } from "react";
import { helpVerifyOtp } from "../api/auth";
import { useNavigate } from "react-router-dom";

function OtpForm({ email, username, password, onVerified }) {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  // fn verify otp
  const handleVerify = async (e) => {
    e.preventDefault();
    const res = await helpVerifyOtp({ email, otp });
    setMsg(res.message || res.error || "");

    if (res.success) {
      await onVerified();
    }
  };

  return (
    <div className="otpbox">
      <h4>Enter OTP sent to {email}</h4>

      {msg && <span className="secText">{msg}</span>}

      <div className="authContainer">
        <input
          className="inpBox"
          type="number"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        ></input>
        <button className="otpbtns" onClick={handleVerify}>
          Verify
        </button>
      </div>
    </div>
  );
}

export default OtpForm;
