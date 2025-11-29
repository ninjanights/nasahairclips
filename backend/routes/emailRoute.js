import express from "express";

import { sendOTPFn, verifyOtp } from "../controllers/emailController.js";

const router = express.Router();

router.post("/sendotp", sendOTPFn);
router.post("/verifyotp", verifyOtp);
export default router;
