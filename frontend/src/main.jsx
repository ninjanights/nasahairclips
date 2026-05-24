import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import React from "react";
import ReactDOM from "react-dom/client";
import { SpaceDashboardProvider } from "./context/SpaceDashboardContext";

const savedTheme = localStorage.getItem("theme") || "dark";
document.documentElement.classList.toggle("dark", savedTheme === "dark");
document.documentElement.dataset.theme = savedTheme;

ReactDOM.createRoot(document.getElementById("root")).render(
  <SpaceDashboardProvider>
    <App />
  </SpaceDashboardProvider>
);
