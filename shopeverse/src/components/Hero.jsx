import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-label">
            PREMIUM COLLECTION 2026
          </span>

          <h1>
            Discover The Future Of Smart
            Shopping
          </h1>

          <p>
            Experience premium products,
            lightning-fast delivery, and
            unbeatable deals crafted for
            modern lifestyles.
          </p>

          <div className="hero-actions">
            <Link
              to="/products"
              className="primary-btn"
            >
              Shop Now
            </Link>

            <Link
              to="/wishlist"
              className="secondary-btn"
            >
              Explore Wishlist
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-card">
              <h3>10K+</h3>
              <p>Premium Products</p>
            </div>

            <div className="hero-stat-card">
              <h3>25K+</h3>
              <p>Happy Customers</p>
            </div>

            <div className="hero-stat-card">
              <h3>99%</h3>
              <p>Positive Reviews</p>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="hero-glow"></div>

          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
            alt="Premium Shopping"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;