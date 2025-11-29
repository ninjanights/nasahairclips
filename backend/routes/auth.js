import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";

import {
  signUpController,
  logInController,
  checkUsernameController,
  checkEmailController,
  deleteAccountController,
} from "../controllers/authControllers.js";

const router = express.Router();

// sign up route
router.post("/signup", signUpController);

// log in route
router.post("/login", logInController);

// avail user?
router.get("/checkusername", checkUsernameController);

// avail email?
router.get("/checkemail", checkEmailController);

// delete acc
router.delete("/deleteaccount", authMiddleware, deleteAccountController);


export default router;
