import { useDispatch, useSelector } from 'react-redux';

import CartItem from '../components/CartItem';
import OrderSummary from '../components/OrderSummary';

import { clearCart } from '../store/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  /* =========================
     CALCULATIONS
  ========================= */

  const totalItems = cartItems.reduce(
    (accumulator, item) =>
      accumulator + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (accumulator, item) =>
      accumulator +
      item.price * item.quantity,
    0
  );

  const shipping =
    subtotal > 0 ? 99 : 0;

  const tax = subtotal * 0.18;

  const grandTotal =
    subtotal + shipping + tax;

  /* =========================
     EMPTY CART
  ========================= */

  if (!cartItems.length) {
    return (
      <main className="cart-page">
        <div className="container">
          <section className="empty-cart">
            <div className="empty-cart-icon">
              🛒
            </div>

            <h1>
              Your Cart Is Empty
            </h1>

            <p>
              Looks like you haven’t
              added anything yet.
            </p>

            <a
              href="/products"
              className="continue-shopping-btn"
            >
              Continue Shopping
            </a>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">
        <section className="cart-header">
          <div>
            <span className="section-label">
              SHOPPING CART
            </span>

            <h1>Your Cart</h1>
          </div>

          <div className="cart-count">
            {totalItems} Items
          </div>
        </section>

        <section className="cart-layout">
          {/* Cart Items */}

          <div className="cart-items-wrapper">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}
          </div>

          {/* Summary */}

          <OrderSummary
            totalItems={totalItems}
            subtotal={subtotal}
            shipping={shipping}
            tax={tax}
            grandTotal={grandTotal}
            clearCart={() =>
              dispatch(clearCart())
            }
          />
        </section>
      </div>
    </main>
  );
};

export default Cart;