// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi NavLink ? → comme Link mais avec style actif sur la page actuelle
// Pourquoi Outlet ? → c'est ici que les pages enfants s'affichent
import { NavLink, Outlet } from "react-router-dom";

// Pourquoi export ? → pour que les enfants puissent importer ce type
export interface SettingsContext {
  user: string; // Pourquoi string ? → le nom de l'utilisateur est du texte
}

function SettingsLayout(): ReactElement {
  return (
    <div>
      <h1>Settings</h1>
      <nav>
        <ul>
          {/* Pourquoi path="account" sans / ? → React Router ajoute /settings/ automatiquement */}
          <li>
            <NavLink
              to="account"
              // Pourquoi className avec isActive ? → pour colorer le lien de la page actuelle
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "nav-active" : ""
              }
            >
              account
            </NavLink>
          </li>
          <li>
            <NavLink
              to="privacy"
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "nav-active" : ""
              }
            >
              privacy
            </NavLink>
          </li>
          <li>
            <NavLink
              to="notifications"
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "nav-active" : ""
              }
            >
              notifications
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

export default SettingsLayout;
