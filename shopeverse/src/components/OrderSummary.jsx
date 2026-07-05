const OrderSummary = ({
  totalItems,
  subtotal,
  shipping,
  tax,
  grandTotal,
  clearCart,
}) => {
  return (
    <aside className="order-summary">
      <h2>Order Summary</h2>

      <div className="summary-details">
        <div>
          <span>Total Items</span>

          <strong>{totalItems}</strong>
        </div>

        <div>
          <span>Subtotal</span>

          <strong>
            ₹{subtotal.toFixed(2)}
          </strong>
        </div>

        <div>
          <span>Shipping</span>

          <strong>
            ₹{shipping.toFixed(2)}
          </strong>
        </div>

        <div>
          <span>Tax</span>

          <strong>
            ₹{tax.toFixed(2)}
          </strong>
        </div>
      </div>

      <div className="summary-total">
        <span>Grand Total</span>

        <h3>
          ₹{grandTotal.toFixed(2)}
        </h3>
      </div>

      <button className="checkout-btn">
        Proceed To Checkout
      </button>

      <button
        className="clear-cart-btn"
        onClick={clearCart}
      >
        Clear Cart
      </button>
    </aside>
  );
};

export default OrderSummary;