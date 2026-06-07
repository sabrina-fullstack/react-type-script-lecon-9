// Pourquoi importer BrowserRouter ? → pour activer le routing dans toute l'application
import { BrowserRouter } from "react-router-dom";
// Pourquoi StrictMode ? → pour détecter les erreurs en développement
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  // Pourquoi BrowserRouter enveloppe tout ? → pour que tous les composants aient accès au routing
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>
  </BrowserRouter>,
);
