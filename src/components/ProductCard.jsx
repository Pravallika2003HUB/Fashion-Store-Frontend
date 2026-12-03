
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { addWishlist } from "../features/wishlistSlice";

function ProductCard({ product, onDelete }) {
  const dispatch = useDispatch();

  // Add product to Wishlist
  function handleWishlist() {
    dispatch(addWishlist(product));
    alert("Product added to Wishlist!");
  }

  // Add product to Cart
  function handleAddToCart() {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Product added to Cart!");
  }

  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />

        {/* Wishlist Button */}
        <button
          className="wishlist-btn"
          onClick={handleWishlist}
          title="Add to Wishlist"
        >
          ♡
        </button>
      </div>

      {/* Product Information */}
      <div className="product-info">

        <p className="product-brand">
          {product.brand}
        </p>

        <h3>{product.name}</h3>

        <p className="product-price">
          ₹{product.price}
        </p>

        {/* Product Actions */}
        <div className="product-actions">

          <Link
            className="view-btn"
            to={`/products/${product.id}`}
          >
            View Product
          </Link>

          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          <Link
            className="edit-btn"
            to={`/edit-product/${product.id}`}
          >
            Edit
          </Link>

          <button
            className="delete-btn"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
