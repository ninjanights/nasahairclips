import express from "express";
import cors from "cors";

import { env } from "./config/env.js";
import newsRoutes from "./routes/dashboardRoute.js";
import apodRoutes from "./routes/apodRoute.js";

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || !env.isProduction) {
        callback(null, true);
        return;
      }

      callback(null, env.corsOrigins.includes(origin));
    },
    credentials: true,
  })
);

// routes
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});
app.use("/api", newsRoutes);
app.use("/api", apodRoutes);

app.listen(env.port, () => console.log(`server live at ${env.port}`));
