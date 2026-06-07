// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";

// Pourquoi une fonction simple ? → c'est une page basique, pas besoin de state
function Home(): ReactElement {
  // Pourquoi h1 ? → c'est le titre principal de la page
  return <h1>Accueil</h1>;
}

// Pourquoi export default ? → c'est le seul composant de ce fichier
export default Home;
