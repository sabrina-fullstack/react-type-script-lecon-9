// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi NavLink ? → comme Link mais avec style actif sur la page actuelle
import { NavLink, Outlet } from "react-router-dom";

// Pourquoi export ? → pour que les enfants puissent importer ce type
export interface DashboardContext {
  user: string; // Pourquoi string ? → le nom de l'utilisateur est du texte
}

function DashboardLayout(): ReactElement {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <ul>
          <li>
            {/* Pourquoi path="overview" sans / ? → React Router ajoute /dashboard/ automatiquement */}
            <NavLink
              to="overview"
              // Pourquoi className avec isActive ? → pour colorer le lien de la page actuelle
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "nav-active" : ""
              }
            >
              Overview
            </NavLink>
          </li>
          <li>
            <NavLink
              to="profile"
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "nav-active" : ""
              }
            >
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink
              to="settings"
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "nav-active" : ""
              }
            >
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>
      {/* Pourquoi context ? → pour passer des données aux enfants sans props */}
      {/* Pourquoi Outlet ? → c'est ici que les enfants s'affichent */}
      <Outlet context={{ user: "Sabrina" }} />
    </div>
  );
}

export default DashboardLayout;
