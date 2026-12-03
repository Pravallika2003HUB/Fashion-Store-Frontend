
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    image: "",
    description: "",
    price: "",
    color: "",
    size: "",
    material: "",
    stock: "",
    rating: "",
    highlight: ""
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await api.get(`/products/${id}`);

        const product = response.data;

        setFormData({
          name: product.name || "",
          brand: product.brand || "",
          category: product.category || "",
          image: product.image || "",
          description: product.description || "",
          price: product.price ?? "",
          color: product.color || "",
          size: Array.isArray(product.size)
            ? product.size.join(", ")
            : product.size || "",
          material: product.material || "",
          stock: product.stock ?? "",
          rating: product.rating ?? "",
          highlight: product.highlight || ""
        });
      } catch (error) {
        console.log(error);
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    }

    getProduct();
  }, [id]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const productData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        rating: formData.rating === ""
          ? null
          : Number(formData.rating),
        size: formData.size
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      };

      await api.put(
        `/products/${id}`,
        productData
      );

      alert("Fashion product updated successfully!");

      navigate("/products");
    } catch (error) {
      console.log(error);
      setError("Unable to update product. Please try again.");
    }
  }

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (error && !formData.name) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="form-container">

      <h1>Edit Fashion Product</h1>

      <p>Update your fashion product information.</p>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="brand"
          placeholder="Brand Name"
          value={formData.brand}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Women's Clothing">Women's Clothing</option>
          <option value="Men's Clothing">Men's Clothing</option>
          <option value="Footwear">Footwear</option>
          <option value="Accessories">Accessories</option>
          <option value="Bags">Bags</option>
        </select>

        <input
          type="text"
          name="image"
          placeholder="Product Image URL"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price (₹)"
          value={formData.price}
          onChange={handleChange}
          min="0"
          required
        />

        <input
          type="text"
          name="color"
          placeholder="Product Color"
          value={formData.color}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="size"
          placeholder="Available Sizes (S, M, L, XL)"
          value={formData.size}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="material"
          placeholder="Material"
          value={formData.material}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          placeholder="Available Stock"
          value={formData.stock}
          onChange={handleChange}
          min="0"
          required
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating (0 to 5)"
          value={formData.rating}
          onChange={handleChange}
          min="0"
          max="5"
          step="0.1"
        />

        <input
          type="text"
          name="highlight"
          placeholder="Collection Highlight"
          value={formData.highlight}
          onChange={handleChange}
        />

        {error && (
          <p className="error-message">{error}</p>
        )}

        <button
          type="submit"
          className="submit-btn"
        >
          Update Fashion Product
        </button>

      </form>
    </div>
  );
}

export default EditProduct;
