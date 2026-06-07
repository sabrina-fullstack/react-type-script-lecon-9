import type { ReactElement } from "react";
import { useOutletContext } from "react-router-dom";
import type { SettingsContext } from "./SettingsLayout";
function Privacy(): ReactElement {
  const { user } = useOutletContext<SettingsContext>();
  return (
    <div>
      <h1>Paramètres de confidentialité</h1>
      <p>Bienvenue, {user}!</p>
    </div>
  );
}
export default Privacy;
