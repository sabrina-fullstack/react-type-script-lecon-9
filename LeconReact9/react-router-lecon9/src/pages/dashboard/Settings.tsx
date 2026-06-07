import type { ReactElement } from "react";
import { useOutletContext } from "react-router-dom";
import type { DashboardContext } from "./DashboardLayout";

function Settings(): ReactElement {
  const { user } = useOutletContext<DashboardContext>();

  return (
    <div>
      <h1>Settings</h1>
      <p>Bienvenue, {user} !</p>
    </div>
  );
}

export default Settings;
