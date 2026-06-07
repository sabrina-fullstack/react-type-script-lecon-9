import type { ReactElement } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Cart(): ReactElement {
  // Pourquoi useLocation ? → pour lire les données passées depuis ProductDetail.tsx
  const location = useLocation();
  // Pourquoi useNavigate ? → pour naviguer vers /products après le clic
  const navigate = useNavigate();
  // Pourquoi location.state ? → c'est là que React Router stocke les données passées avec navigate()
  const productId = location.state?.productId;

  return (
    <div>
      <h1>Panier</h1>
      {/* Pourquoi productId ? → affiche l'id du produit ajouté au panier */}
      {productId ? (
        <p>Produit ajouté au panier : {productId}</p>
      ) : (
        <p>Aucun produit ajouté au panier</p>
      )}
      {/* Bouton ajouté pour continuer les achats après avoir mis un produit au panier */}
      <button onClick={() => navigate("/products")}>
        Continuer mes achats
      </button>
    </div>
  );
}

export default Cart;
