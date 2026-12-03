
import {
  useDispatch,
  useSelector
} from "react-redux";

import { Link } from "react-router-dom";

import {
  removeWishlist
} from "../features/wishlistSlice";

function Wishlist() {
  const dispatch = useDispatch();

  const wishlist = useSelector(
    state => state.wishlist
  );

  return (
    <div className="wishlist-container">

      <div className="wishlist-header">
        <p className="wishlist-subtitle">
          YOUR FAVOURITE STYLES
        </p>

        <h1 className="page-title">
          My Wishlist ♡
        </h1>

        <p>
          Save your favourite fashion products
          and find them whenever you want.
        </p>
      </div>

      {wishlist.length === 0 ? (

        <div className="empty-wishlist">

          <h2>Your Wishlist is Empty</h2>

          <p>
            You haven't saved any fashion products yet.
            Explore our collection and add your favourites!
          </p>

          <Link
            to="/products"
            className="shop-btn"
          >
            Explore Collection
          </Link>

        </div>

      ) : (

        <div className="wishlist-grid">

          {wishlist.map(product => (

            <div
              key={product.id}
              className="wishlist-card"
            >

              <Link to={`/products/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                />
              </Link>

              <div className="wishlist-content">

                <p className="wishlist-brand">
                  {product.brand}
                </p>

                <h2>
                  {product.name}
                </h2>

                <p>
                  {product.category}
                </p>

                <p className="wishlist-rating">
                  ⭐ {product.rating || "Not rated"}
                </p>

                <h3 className="wishlist-price">
                  ₹{product.price}
                </h3>

                <div className="wishlist-actions">

                  <Link
                    to={`/products/${product.id}`}
                    className="view-btn"
                  >
                    View Product
                  </Link>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(
                        removeWishlist(product.id)
                      )
                    }
                  >
                    ♡ Remove
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Wishlist;
