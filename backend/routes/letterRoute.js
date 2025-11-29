import express from "express";
import {
  sendOtpLetterController,
  verifyLetterOtpController,
  subscribeLetterController,
  unsubscribeLetterController,
  getLetterStatusController,
} from "../controllers/letterController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Send OTP for letter subscription
router.post("/sendletterotp", sendOtpLetterController);

// Verify OTP
router.post("/verifyletterotp", verifyLetterOtpController);

// Subscribe (after OTP verified)
router.post("/subscribeletter", authMiddleware, subscribeLetterController);

// Unsubscribe (protected, requires auth middleware)
router.post("/unsubscribeletter", authMiddleware, unsubscribeLetterController);

// get letter status
router.get("/letterstatus", authMiddleware, getLetterStatusController);
export default router;
