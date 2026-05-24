import express from "express";
import { getCmeRange, getSpaceDashboardData } from "../controllers/newsController.js";

const router = express.Router();

router.get("/newsdashboard", getSpaceDashboardData);
router.get("/newsdashboard/cme-range", getCmeRange);

export default router;
