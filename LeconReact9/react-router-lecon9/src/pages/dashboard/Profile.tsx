import type { ReactElement } from "react"
import { useOutletContext } from "react-router-dom"
import type { DashboardContext } from "./DashboardLayout"
function Profile(): ReactElement {
  const { user } = useOutletContext<DashboardContext>();

  return (
    <div>
      <h1>Profile</h1>
      <p>Bienvenue, {user} !</p>
    </div>
  );
}

export default Profile;
