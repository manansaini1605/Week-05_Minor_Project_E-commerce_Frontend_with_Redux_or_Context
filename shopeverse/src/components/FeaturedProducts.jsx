import { Link } from 'react-router-dom';

const featuredProducts = [
  {
    id: 1,
    title: 'Premium Smart Watch',
    category: 'Wearables',
    price: '₹12,999',
    image:
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Modern Wireless Headphones',
    category: 'Audio',
    price: '₹8,499',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Minimal Sneakers',
    category: 'Fashion',
    price: '₹5,999',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Luxury Perfume',
    category: 'Beauty',
    price: '₹3,499',
    image:
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop',
  },
];

const FeaturedProducts = () => {
  return (
    <section className="products-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">
              FEATURED COLLECTION
            </span>

            <h2>Featured Products</h2>
          </div>

          <Link
            to="/products"
            className="section-link"
          >
            View All
          </Link>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product) => (
            <article
              className="product-showcase-card"
              key={product.id}
            >
              <div className="product-image-box">
                <img
                  src={product.image}
                  alt={product.title}
                />

                <span className="product-category">
                  {product.category}
                </span>
              </div>

              <div className="product-details">
                <h3>{product.title}</h3>

                <div className="product-bottom">
                  <span className="product-price">
                    {product.price}
                  </span>

                  <button>
                    Add To Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;