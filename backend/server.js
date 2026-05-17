import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import newsRoutes from "./routes/dashboardRoute.js";

dotenv.config();
const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// routes
app.use("/api", newsRoutes);

app.listen(PORT, () => console.log(`server live at ${PORT}`));
