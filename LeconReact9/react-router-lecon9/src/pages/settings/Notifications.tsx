import type { ReactElement } from "react";
import { useOutletContext } from "react-router-dom";
import type { SettingsContext } from "./SettingsLayout";
function Notifications(): ReactElement {
  const { user } = useOutletContext<SettingsContext>();
  return (
    <div>
      <h1>Paramètres de notifications</h1>  
      <p>Bienvenue, {user}!</p>
    </div>
  );
}

export default Notifications;
