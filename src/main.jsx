import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/typography.css";
import "./styles/blocks.css";
import "./styles/desk.css";
import "./styles/ledger.css";
import "./styles/effects.css";
import "./styles/scholar.css"
import "./styles/screens.css";
import "./styles/tutorial.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);