import { sendOtpEmail } from "../utils/sendOtpEmail.js";

// otp store
const otpStore = new Map();

// generate otp
export const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// send OTP Email - fn()
export const sendOTPFn = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res
      .status(400)
      .json({ success: false, message: "Email is required" });
  }
  const otp = generateOTP();

  otpStore.set(email, otp);
  setTimeout(() => otpStore.delete(email), 5 * 60 * 1000);

  try {
    const sent = await sendOtpEmail(email, otp);
    if (sent) {
      res.json({ success: true, message: "OTP sent, expires in 5 min." });
    } else {
      res
        .status(500)
        .json({ success: false, message: "failed to send OTP email" });
    }
  } catch (e) {
    console.error("Unexpected error:", e);
    res.status(500).json({ success: false, message: "internal server error" });
  }
};

// verify otp - fn()
export const verifyOtp = (req, res) => {
  const { email, otp } = req.body;
  const validOtp = otpStore.get(email);

  if (validOtp === otp) {
    otpStore.delete(email);
    res.json({ success: true, message: "OTP verified" });
  } else {
    res.status(400).json({ success: false, message: "Invalid or expired OTP" });
  }
};
