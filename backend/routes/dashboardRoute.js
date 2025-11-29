import express from "express";
import { getEachEvent, getSpaceDashboardData } from "../controllers/newsController.js";

const router = express.Router();

// Route to get news and facts
router.get("/newsdashboard", getSpaceDashboardData);
router.get("/newsdashboard/:event", getEachEvent)


export default router;