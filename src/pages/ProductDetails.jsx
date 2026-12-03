
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.log(error);
        setError("Unable to load product details.");
      }
    }

    getProduct();
  }, [id]);

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!product) {
    return <h2>Loading product details...</h2>;
  }

  return (
    <div className="product-details">

      <div className="details-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="details-content">

        <p className="brand">
          {product.brand}
        </p>

        <h1>{product.name}</h1>

        <p className="description">
          {product.description}
        </p>

        <h2 className="price">
          ₹ {product.price}
        </h2>

        <p className="rating">
          ⭐ {product.rating || "No rating available"}
        </p>

        <div className="fashion-info">

          <p>
            <strong>Category:</strong>
            {" "}{product.category}
          </p>

          <p>
            <strong>Color:</strong>
            {" "}{product.color}
          </p>

          <p>
            <strong>Size:</strong>
            {" "}{product.size || "Available sizes vary"}
          </p>

          <p>
            <strong>Material:</strong>
            {" "}{product.material || "Not specified"}
          </p>

          <p>
            <strong>Stock:</strong>
            {" "}{product.stock} Units Available
          </p>

          <p>
            <strong>Highlights:</strong>
            {" "}{product.highlight}
          </p>

        </div>

        <h3>Product Features</h3>

        {product.features && (
          <ul>
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        )}

        <Link to="/products" className="back-btn">
          Continue Shopping
        </Link>

      </div>

    </div>
  );
}

export default ProductDetails;
