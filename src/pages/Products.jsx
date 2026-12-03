
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import api from "../services/api";
import ProductCard from "../components/ProductCard";

function Products({ category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await api.get("/products");

      const filteredProducts = category
        ? response.data.filter(
            (product) =>
              product.category?.toLowerCase() ===
              category.toLowerCase()
          )
        : response.data;

      setProducts(filteredProducts);
    } catch (error) {
      console.log(error);
      setError("Unable to load fashion products.");
    } finally {
      setLoading(false);
    }
  }

  async function deleteProduct(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts((prevProducts) =>
        prevProducts.filter(
          (product) => product.id !== id
        )
      );
    } catch (error) {
      console.log(error);
      alert("Unable to delete product.");
    }
  }

  if (loading) {
    return <h2>Loading fashion collection...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="fashion-products">
      <div className="products-header">
        <div>
          <p className="collection-subtitle">
            EXPLORE THE LATEST TRENDS
          </p>

          <h1>
            {category
              ? `${category} Collection`
              : "Our Fashion Collection"}
          </h1>

          <p>
            Discover stylish outfits and the latest
            fashion trends for every occasion.
          </p>
        </div>

        <Link
          to="/add-product"
          className="add-product-btn"
        >
          + Add Product
        </Link>
      </div>

      <div className="products">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={deleteProduct}
            />
          ))
        ) : (
          <p>No fashion products available.</p>
        )}
      </div>
    </div>
  );
}

export default Products;
