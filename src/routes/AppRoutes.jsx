
import { Routes, Route } from "react-router-dom";

import AddProduct from "../pages/AddProduct";
import EditProduct from "../pages/EditProduct";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Logout from "../pages/Logout";
import Wishlist from "../pages/Wishlist";
import Men from "../pages/Men";
import Women from "../pages/Women";
import Accessories from "../pages/Accessories";
import Cart from "../pages/Cart";

import ProtectedRoute from "./ProtectedRoute";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Back to Home</a>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />} />

      <Route path="/men" element={<Men />} />
      <Route path="/women" element={<Women />} />
      <Route path="/accessories" element={<Accessories />} />

      {/* Shopping Cart */}
      <Route path="/cart" element={<Cart />} />

      {/* Admin Routes */}
      <Route
        path="/add-product"
        element={
          <ProtectedRoute adminOnly>
            <AddProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-product/:id"
        element={
          <ProtectedRoute adminOnly>
            <EditProduct />
          </ProtectedRoute>
        }
      />

      {/* User Routes */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/wishlist" element={<Wishlist />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
