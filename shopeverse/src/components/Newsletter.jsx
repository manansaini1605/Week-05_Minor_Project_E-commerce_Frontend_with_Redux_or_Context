const Newsletter = () => {
  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-card">
          <span className="section-label">
            NEWSLETTER
          </span>

          <h2>
            Subscribe For Exclusive
            Offers
          </h2>

          <p>
            Get updates on new arrivals,
            discounts, and premium shopping
            experiences directly in your
            inbox.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
            />

            <button type="submit">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;