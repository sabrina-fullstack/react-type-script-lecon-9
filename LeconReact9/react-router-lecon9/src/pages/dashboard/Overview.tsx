// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi useOutletContext ? → pour lire les données envoyées par le parent via Outlet
import { useOutletContext } from "react-router-dom";
// Pourquoi importer DashboardContext ? → pour typer les données du context
import type { DashboardContext } from "./DashboardLayout";

function Overview(): ReactElement {
  // Pourquoi <DashboardContext> ? → pour dire à TypeScript quel type de données on attend
  const { user } = useOutletContext<DashboardContext>();
  return (
    <div>
      <h1>Overview</h1>
      {/* Pourquoi {user} ? → on affiche le nom reçu depuis DashboardLayout */}
      <p>Bienvenue, {user} !</p>
    </div>
  );
}

export default Overview;
