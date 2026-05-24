import dotenv from "dotenv";

dotenv.config();

const parseCorsOrigins = (value = "") =>
  value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

const requiredEnv = ["NASA_API_KEY"];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);

if (missingEnv.length) {
  throw new Error(`Missing required environment variables: ${missingEnv.join(", ")}`);
}

export const env = {
  corsOrigins: parseCorsOrigins(process.env.CORS_ORIGIN),
  isProduction: process.env.NODE_ENV === "production",
  nasaApiKey: process.env.NASA_API_KEY,
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 8000,
};
