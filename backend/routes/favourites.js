import express from "express";
import Apoduser from "../models/user.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  handleAddFav,
  handleShowFav,
  handleRemoveFav
} from "../controllers/handleFavourites.js";

const router = express.Router();

router.post("/addfavourites", authMiddleware, handleAddFav);
router.get("/favouritelist", authMiddleware, handleShowFav);
router.delete("/removefavourite", authMiddleware, handleRemoveFav)

export default router;
