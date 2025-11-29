import sgMail from "@sendgrid/mail";
import dotenv from "dotenv";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "../.env.local"), // go up one folder from utils
  override: true,
  debug: true,
});

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export const sendOtpEmail = async (to, otp) => {
  const msg = {
    to,
    from: process.env.FROM_EMAIL,
    subject: "Your OTP Code",
    text: `Your One Time Password is ${otp}. It will expire in 5 minutes.`,
    html: `<strong>Your OTP Code:</strong> ${otp} <br> This code will expire in 5 minutes.`,
  };

  try {
    await sgMail.send(msg);
    console.log(`OTP mail sent to ${to}`);
    return true;
  } catch (e) {
    console.error("Error sending OTP email: ", e);
    if (e.response) {
      console.error(e.response.body);
    }
    return false;
  }
};

export const sendLetterOtpEmail = async (to, otp) => {
  const msg = {
    to,
    from: process.env.FROM_EMAIL,
    subject: "Your OTP Code for letters",
    text: `Your One Time Password is ${otp}. It will expire in 5 minutes.`,
    html: `<strong>Your OTP Code:</strong> ${otp} <br> This code will expire in 5 minutes.`,
  };

  try {
    await sgMail.send(msg);
    console.log(`OTP mail sent to ${to}`);
    return true;
  } catch (e) {
    console.error("Error sending OTP email: ", e);
    if (e.response) {
      console.error(e.response.body);
    }
    return false;
  }
};
