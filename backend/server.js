import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import favRoutes from "./routes/favourites.js";
import emailRoutes from "./routes/emailRoute.js";
import newsRoutes from "./routes/dashboardRoute.js";
import letterRoutes from "./routes/letterRoute.js"

dotenv.config();
const PORT = process.env.PORT;
const app = express();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

app.use(express.json());
app.use(cors());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/favourites", favRoutes);
app.use("/api/letters", letterRoutes);
app.use("/api", newsRoutes);
app.use("/email", emailRoutes);

app.listen(PORT, () => console.log(`server live at ${PORT}`));
