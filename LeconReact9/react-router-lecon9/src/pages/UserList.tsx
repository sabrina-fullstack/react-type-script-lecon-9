// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi Link ? → pour naviguer vers le profil sans recharger la page
import { Link } from "react-router-dom";

function ListUsers(): ReactElement {
  return (
    <div>
      <h1>List Users</h1>
      {/* Pourquoi /users/1 ? → correspond à la route /users/:userId avec userId = 1 */}
      <Link to="/users/1">View User 1</Link>
      <Link to="/users/2">View User 2</Link>
      <Link to="/users/3">View User 3</Link>
    </div>
  );
}

export default ListUsers;
