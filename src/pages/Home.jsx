
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero-section">

        <div className="hero-content">

          <p className="hero-subtitle">
            NEW COLLECTION 2026
          </p>

          <h1>
            Elevate Your Style.
            <br />
            Define Your Look.
          </h1>

          <p className="hero-description">
            Discover the latest fashion trends and
            explore our exclusive collection of clothing,
            footwear and accessories.
          </p>

          <Link to="/products" className="shop-btn">
            SHOP NOW →
          </Link>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Latest fashion collection"
          />
        </div>

      </section>

      {/* CATEGORY SECTION */}
      <section className="home-categories">

        <p className="category-subtitle">
          FIND YOUR STYLE
        </p>

        <h2>Explore Our Collection</h2>

        <p className="category-description">
          Discover styles that match your personality.
        </p>

        <div className="category-links">

          <Link to="/women" className="category-card">
            <span>01</span>
            <h3>Women's Fashion</h3>
            <p>Explore Collection →</p>
          </Link>

          <Link to="/men" className="category-card">
            <span>02</span>
            <h3>Men's Fashion</h3>
            <p>Explore Collection →</p>
          </Link>

          <Link to="/accessories" className="category-card">
            <span>03</span>
            <h3>Accessories</h3>
            <p>Explore Collection →</p>
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;
