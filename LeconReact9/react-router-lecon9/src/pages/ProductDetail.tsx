import type { ReactElement } from "react";
// Pourquoi useParams ? → pour lire l'id du produit dans l'URL (/products/:productId)
// Pourquoi useNavigate ? → pour naviguer vers /cart après le clic sur le bouton
import { useParams, useNavigate } from "react-router-dom";

// Pourquoi interface Product ? → pour typer chaque produit du tableau
interface Product {
  id: string; // Pourquoi string ? → les ids dans l'URL sont toujours des strings
  name: string; // Pourquoi string ? → le nom est du texte
  price: number; // Pourquoi number ? → le prix est un nombre (pas une string)
}

// Pourquoi en dehors de la fonction ? → les données ne changent pas, pas besoin de state
const products: Product[] = [
  { id: "1", name: "Product 1", price: 10 },
  { id: "2", name: "Product 2", price: 20 },
  { id: "3", name: "Product 3", price: 30 },
];

function ProductDetail(): ReactElement {
  // Pourquoi <{ productId: string }> ? → on dit à TypeScript que productId est une string
  // Pourquoi productId ? → doit correspondre exactement au nom dans la route :productId
  const { productId } = useParams<{ productId: string }>();

  // Pourquoi useNavigate ? → pour naviguer vers /cart après le clic sur le bouton
  const navigate = useNavigate();

  // Pourquoi vérifier !productId ? → l'URL pourrait être incorrecte
  if (!productId) return <p>Produit introuvable</p>;

  // Pourquoi .find() ? → pour chercher le produit dont l'id correspond à l'URL
  // Pourquoi p.id === productId ? → les deux sont des strings, pas besoin de Number()
  const product = products.find((p) => p.id === productId);

  // Pourquoi vérifier !product ? → l'id pourrait ne correspondre à aucun produit
  if (!product) return <p>Produit introuvable</p>;

  return (
    <div>
      {/* Pourquoi {product.name} ? → affiche le vrai nom depuis le tableau */}
      <h1>Détail du produit {product.name}</h1>
      {/* Pourquoi {product.price} ? → affiche le vrai prix depuis le tableau */}
      <p>Prix: {product.price} €</p>
      {/* Pourquoi navigate("/cart") ? → redirige vers la page panier après le clic */}
      {/* Pourquoi state: { productId } ? → passe l'id du produit à Cart.tsx de façon cachée */}
      <button onClick={() => navigate("/cart", { state: { productId } })}>
        Ajouter au panier 🛒
      </button>
    </div>
  );
}

// Pourquoi export default ? → c'est le seul composant de ce fichier
export default ProductDetail;
