// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi Link ? → pour naviguer vers le détail sans recharger la page
import { Link } from "react-router-dom";

// Pourquoi une interface Post ? → pour typer chaque post du tableau
interface Post {
  id: string; // Pourquoi string ? → les ids dans l'URL sont toujours des strings
  title: string; // Pourquoi string ? → le titre est du texte
  body: string; // Pourquoi string ? → le contenu est du texte
}

// Pourquoi en dehors de la fonction ? → les données ne changent pas, pas besoin de state
const posts: Post[] = [
  { id: "1", title: "Post 1", body: "Lorem ipsum dolor sit amet." },
  { id: "2", title: "Post 2", body: "Consectetur adipiscing elit." },
  { id: "3", title: "Post 3", body: "Sed do eiusmod tempor incididunt." },
  { id: "4", title: "Post 4", body: "Ut labore et dolore magna aliqua." },
  { id: "5", title: "Post 5", body: "Ut enim ad minim veniam." },
];

function ListPosts(): ReactElement {
  return (
    <div>
      <h1>List Posts</h1>
      {/* Pourquoi .map() ? → pour afficher un lien pour chaque post du tableau */}
      {posts.map((post) => (
        // Pourquoi key={post.id} ? → React a besoin d'une clé unique pour chaque élément
        // Pourquoi template string ? → pour construire l'URL dynamiquement
        <Link key={post.id} to={`/posts/${post.id}`}>
          View Post {post.id}
        </Link>
      ))}
    </div>
  );
}

export default ListPosts;
