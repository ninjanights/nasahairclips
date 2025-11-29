import Apoduser from "../models/user.js";

import {
  generateOTPForLetter,
  saveLetterOtp,
  verifyLetterOtp,
  getIfExistingOtp,
} from "../utils/letterUtils.js";
import { sendApodLetterEmail } from "../utils/sendApodEmail.js";

import { sendLetterOtpEmail } from "../utils/sendOtpEmail.js";

// generate and send otp
export const sendOtpLetterController = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res
      .status(400)
      .json({ success: false, message: "Email is required" });
  }
  // existing {email: otp}
  const existingEmailOtp = await getIfExistingOtp(email);

  if (existingEmailOtp) {
    const now = Date.now();
    const diff = (now - existingEmailOtp.createdAt) / 1000;
    if (diff < 300) {
      return res.status(200).json({
        success: true,
        message: `OTP already sent to ${email}, please try again after ${Math.ceil(
          (300 - diff) / 60
        )} min.`,
      });
    }
  } else {
    let otpNowOrThen = generateOTPForLetter();
    saveLetterOtp(email, otpNowOrThen);
    const sent = await sendLetterOtpEmail(email, otpNowOrThen);
    if (sent) {
      res.json({
        success: true,
        message: `OTP sent to ${email}, expires in 5 min.`,
      });
    } else {
      res.status(500).json({ success: false, message: "Failed to send OTP" });
    }
  }
};

// verify otp
export const verifyLetterOtpController = async (req, res) => {
  const { email, otp } = req.body;
  try {
    const isValid = await verifyLetterOtp(email, otp);

    if (!isValid) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid OTP or Expired OTP" });
    }

    const existingUser = await Apoduser.findOne({ email });

    if (existingUser && existingUser.isVerified) {
      return res.json({
        success: true,
        alreadyVerified: true,
        message: "User is already verified",
        user: existingUser,
      });
    }

    if (isValid) {
      const updatedUser = await Apoduser.findOneAndUpdate(
        { email },
        { isVerified: true },
        { new: true, upsert: true }
      );
      res.json({
        success: true,
        alreadyVerified: false,
        message: "OTP verified",
        user: updatedUser,
      });

      console.log("verifieddd");
    } else {
      res
        .status(400)
        .json({ success: false, message: "Invalid or expired OTP" });
    }
  } catch (e) {
    console.error("verifyLetterOtpController error:", e.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// sub Letter - after otp verify
export const subscribeLetterController = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await Apoduser.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        messgae: "Please verify OTP before subscribing.",
      });
    }
    user.subscribed = true;
    await user.save();
    await sendApodLetterEmail(user.email);
    res.json({ success: true, message: "Subscribed successfully" });
  } catch (e) {
    console.log(e);
    res
      .status(500)
      .json({ success: false, message: "Server error while subscribing" });
  }
};

// un-Sub letter
export const unsubscribeLetterController = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await Apoduser.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "please verify OTP before unsubscribing.",
      });
    }

    user.subscribed = false;
    await user.save();

    res
      .status(200)
      .json({ success: true, message: "Unsubscribed successfully" });
  } catch (e) {
    console.log(e.message);
    res
      .status(500)
      .json({ success: false, message: "Server Error while unsubscribing" });
  }
};

// get letter status
export const getLetterStatusController = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await Apoduser.findById(userId);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    res.json({
      success: true,
      user: {
        email: user.email,
        isVerified: user.isVerified,
        subscribed: user.subscribed,
        subscribedAt: user.createdAt,
        emailCount: user.emailCount,
      },
    });
  } catch (e) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
