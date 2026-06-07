// // Pourquoi import type ? → ReactElement est un type TypeScript
// import type { ReactElement } from "react";
// // Pourquoi useParams ? → pour lire le paramètre userId dans l'URL
// import { useParams } from "react-router-dom";

// // Pourquoi une interface User ? → pour typer les données de chaque utilisateur
// interface User {
//   id: number; // Pourquoi number ? → l'id est un nombre entier
//   name: string; // Pourquoi string ? → le nom est du texte
//   email: string; // Pourquoi string ? → l'email est du texte
// }

// // Pourquoi un tableau en dehors de la fonction ? → les données ne changent pas, pas besoin de state
// const users: User[] = [
//   { id: 1, name: "Sarah", email: "sarah@exemple.com" },
//   { id: 2, name: "David", email: "david@exemple.com" },
//   { id: 3, name: "Yael", email: "yael@exemple.com" },
// ];

// function UserProfile(): ReactElement {
//   // Pourquoi <{ userId: string }> ? → on dit à TypeScript que userId est une string
//   const { userId } = useParams<{ userId: string }>();

//   // Pourquoi Number(userId) ? → userId est une string ("1"), id est un number (1)
//   const user = users.find((u) => u.id === Number(userId));

//   // Pourquoi vérifier !user ? → l'utilisateur pourrait aller sur /users/99 qui n'existe pas
//   if (!user) return <p>Utilisateur introuvable</p>;

//   return (
//     <div>
//       {/* Pourquoi user.name ? → on affiche le vrai nom depuis le tableau */}
//       <h1>{user.name}</h1>
//       <p>{user.email}</p>
//     </div>
//   );
// }

// export default UserProfile;
import type { ReactElement } from "react";
import { useParams } from "react-router-dom";

interface UserParams {
  id: string;
}
interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [
  { id: 1, name: "Sarah", email: "sarah@exemple.com" },
  { id: 2, name: "David", email: "david@exemple.com" },
  { id: 3, name: "Yael", email: "yael@exemple.com" },
];

function UserProfile(): ReactElement {
  //  la nouvelle version avec UserParams et Readonly
  const { id } = useParams<Readonly<UserParams>>()

 //  la nouvelle version avec UserParams et Readonly
 const user = users.find((u) => u.id === Number(id))

  // Pourquoi vérifier !user ? → l'utilisateur pourrait aller sur /users/99 qui n'existe pas
  if (!user) return <p>Utilisateur introuvable</p>;

  return (
    <div>
      {/* Pourquoi user.name ? → on affiche le vrai nom depuis le tableau */}
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

export default UserProfile;
