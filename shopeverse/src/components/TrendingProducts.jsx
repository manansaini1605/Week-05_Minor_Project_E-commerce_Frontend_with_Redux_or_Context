const trendingProducts = [
  {
    id: 1,
    title: 'Gaming Laptop',
    sales: '12K+ Orders',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'DSLR Camera',
    sales: '9K+ Orders',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Luxury Handbag',
    sales: '15K+ Orders',
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop',
  },
];

const TrendingProducts = () => {
  return (
    <section className="trending-section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-label">
              HOT PICKS
            </span>

            <h2>Trending Products</h2>
          </div>
        </div>

        <div className="trending-grid">
          {trendingProducts.map((product) => (
            <div
              className="trending-card"
              key={product.id}
            >
              <img
                src={product.image}
                alt={product.title}
              />

              <div className="trending-overlay">
                <h3>{product.title}</h3>

                <p>{product.sales}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;