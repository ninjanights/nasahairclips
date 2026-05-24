import express from "express";
import { getApod, getApodRange } from "../controllers/apodController.js";

const router = express.Router();

router.get("/apod", getApod);
router.get("/apod/range", getApodRange);

export default router;
