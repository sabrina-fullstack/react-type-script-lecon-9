// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi useOutletContext ? → pour lire les données envoyées par le Layout parent
import { useOutletContext } from "react-router-dom";
// Pourquoi importer SettingsContext ? → pour typer les données du context
import type { SettingsContext } from "./SettingsLayout";

function Account(): ReactElement {
  // Pourquoi <SettingsContext> ? → pour dire à TypeScript quel type de données on attend
  const { user } = useOutletContext<SettingsContext>();
  return (
    <div>
      <h1>Paramètres du compte</h1>
      {/* Pourquoi {user} ? → on affiche le nom reçu depuis SettingsLayout */}
      <p>Bienvenue, {user}!</p>
    </div>
  );
}

export default Account;
