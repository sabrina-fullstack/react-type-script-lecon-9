import type { ReactElement } from "react";
import { NavLink } from "react-router-dom";

interface NavItem {
  path: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: "/", label: "Accueil" },
  { path: "/about", label: "À propos" },
  { path: "/contact", label: "Contactez nous" },
  { path: "/users", label: "Users" },
  { path: "/dashboard", label: "Tableau de bord" },
  { path: "/posts", label: "Articles" },
  { path: "/products", label: "Boutique" },
  { path: "/settings", label: "Paramètres" },
];

function Navbar(): ReactElement {
  return (
    <nav>
      <ul>
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }: { isActive: boolean }) =>
                isActive ? "active" : ""
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;

// // Pourquoi import type ? → ReactElement est un type TypeScript
// import type { ReactElement } from "react";
// // Pourquoi Link ? → pour naviguer sans recharger la page (SPA)
// import { Link } from "react-router-dom";

// function Navbar(): ReactElement {
//   return (
//     <nav>
//       <ul>
//         {/* Pourquoi Link to="/" et pas <a href="/"> ? → Link ne recharge pas la page */}
//         <li>
//           <Link to="/">Accueil</Link>
//         </li>
//         <li>
//           <Link to="/about">À propos</Link>
//         </li>
//         <li>
//           <Link to="/contact">Contact</Link>
//         </li>
//         <li>
//           <Link to="/users">Users</Link>
//         </li>
//         <li>
//           <Link to="/dashboard">Dashboard</Link>
//         </li>
//         <li>
//           <Link to="/posts">Posts</Link>
//         </li>
//         {/* Pourquoi ce lien ? → pour tester la page 404 */}
//         <li>
//           <Link to="/unknown" style={{ color: "red" }}>
//             Unknown
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;
