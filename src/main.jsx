import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "vazirmatn/Vazirmatn-font-face.css";
import "./styles/global.css";
import "./styles/animations.css";
import App from "./App.jsx";
import { initTheme } from "./utils/theme";

initTheme();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
