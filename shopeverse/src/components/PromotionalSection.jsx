const PromotionalSection = () => {
  return (
    <section className="promo-section">
      <div className="container promo-container">
        <div className="promo-card large-card">
          <span>LIMITED OFFER</span>

          <h2>
            Up To 50% Off On Premium
            Electronics
          </h2>

          <p>
            Discover unbeatable deals on
            modern gadgets and smart
            devices.
          </p>

          <button>Explore Deals</button>
        </div>

        <div className="promo-column">
          <div className="promo-card">
            <span>NEW ARRIVALS</span>

            <h3>
              Fresh Fashion Collection
            </h3>

            <button>Shop Fashion</button>
          </div>

          <div className="promo-card">
            <span>FREE SHIPPING</span>

            <h3>
              Orders Above ₹1999
            </h3>

            <button>Start Shopping</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalSection;