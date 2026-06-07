// Pourquoi import type ? → ReactElement est un type TypeScript
import type { ReactElement } from "react";
// Pourquoi useParams ? → pour lire le paramètre postId dans l'URL
import { useParams } from "react-router-dom";

function PostDetail(): ReactElement {
  // Pourquoi <{ postId: string }> ? → on dit à TypeScript que postId est une string
  // Pourquoi postId et pas id ? → doit correspondre exactement au nom dans la route :postId
  const { postId } = useParams<{ postId: string }>();

  // Pourquoi vérifier !postId ? → l'utilisateur pourrait aller sur une URL incorrecte
  if (!postId) return <p>Post introuvable</p>;

  return (
    <div>
      {/* Pourquoi {postId} ? → on affiche la valeur lue dans l'URL */}
      <h1>Détail du post {postId}</h1>
    </div>
  );
}

export default PostDetail;
