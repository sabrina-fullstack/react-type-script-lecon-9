// Pourquoi import type ? → ReactElement est un type TypeScript, pas un composant
import type { ReactElement } from "react";
// Pourquoi Routes et Route ? → Routes = conteneur, Route = une seule règle URL → composant
import { Routes, Route, Navigate } from "react-router-dom";
// Pourquoi importer Navbar ici ? → pour qu'elle soit visible sur toutes les pages
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
// Pourquoi importer ListUsers et UserProfile ? → ce sont les pages de l'exercice 02
import ListUsers from "./pages/UserList";
import UserProfile from "./pages/UserProfile";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import Settings from "./pages/dashboard/Settings";
import Profile from "./pages/dashboard/Profile";
// Pourquoi importer ListPosts et PostDetail ? → ce sont les pages du devoir maison
import ListPosts from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import SettingsLayout from "./pages/settings/SettingsLayout";
import Privacy from "./pages/settings/Privacy";
import Notifications from "./pages/settings/Notifications";
import Account from "./pages/settings/Account";
import Cart from "./pages/Cart";
import ProductDetail from "./pages/ProductDetail";
import ProductList from "./pages/ProductList";
function App(): ReactElement {
  return (
    <>
      {/* Pourquoi Navbar est en dehors de Routes ? → pour qu'elle reste visible sur toutes les pages */}
      <Navbar />
      <Routes>
        <Route path="/settings" element={<SettingsLayout />}>
          <Route index element={<Navigate to="/settings/account" replace />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="account" element={<Account />} />
        </Route>

        {/* Pourquoi path="/" ? → c'est la page d'accueil, l'URL de base */}
        <Route path="/" element={<Home />} />
        {/* Pourquoi path="/about" ? → correspond à l'URL /about */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/* Pourquoi path="/users" ? → affiche la liste des utilisateurs */}
        <Route path="/users" element={<ListUsers />} />
        {/* Pourquoi :userId ? → partie dynamique, accepte n'importe quelle valeur */}
        {/* <Route path="/users/:userId" element={<UserProfile />} /> */}
        {/* Nouveau code : */}
        <Route path="/users/:id" element={<UserProfile />} />
        {/* Routes dashboard imbriquées — à ajouter ici */}
        {/* Pourquoi Route avec > et pas /> ? → car elle a des enfants à l'intérieur */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* Pourquoi path="overview" sans / ? → React Router ajoute /dashboard/ automatiquement */}
          <Route path="overview" element={<Overview />} />
          {/* Pourquoi path="settings" ? → correspond à /dashboard/settings */}
          <Route path="settings" element={<Settings />} />
          {/* Pourquoi path="profile" ? → correspond à /dashboard/profile */}
          <Route path="profile" element={<Profile />} />
        </Route>
        {/* Pourquoi path="/posts" ? → affiche la liste des posts */}
        <Route path="/posts" element={<ListPosts />} />
        {/* Pourquoi :postId ? → partie dynamique, accepte n'importe quel id de post */}
        <Route path="/posts/:postId" element={<PostDetail />} />
        {/* Pourquoi path="/products" ? → affiche la liste des produits */}
        <Route path="/products" element={<ProductList />} />
        {/* Pourquoi :productId ? → partie dynamique, accepte n'importe quel id de produit */}
        <Route path="/products/:productId" element={<ProductDetail />} />
        {/* Pourquoi path="/cart" ? → affiche la page du panier */}
        <Route path="/cart" element={<Cart />} />
        {/* Pourquoi * en dernier ? → attrape toutes les URLs inconnues */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
