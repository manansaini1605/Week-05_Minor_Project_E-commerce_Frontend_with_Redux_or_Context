import { useDispatch } from 'react-redux';

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from '../store/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const {
    id,
    title,
    thumbnail,
    price,
    quantity,
    stock,
    category,
  } = item;

  return (
    <article className="cart-item">
      <div className="cart-item-image-wrapper">
        <img
          src={thumbnail}
          alt={title}
          className="cart-item-image"
        />
      </div>

      <div className="cart-item-content">
        <div className="cart-item-top">
          <div>
            <span className="cart-category">
              {category}
            </span>

            <h3>{title}</h3>
          </div>

          <button
            className="remove-item-btn"
            onClick={() =>
              dispatch(removeFromCart(id))
            }
          >
            ✕
          </button>
        </div>

        <div className="cart-item-meta">
          <span>
            Stock: {stock}
          </span>

          <span>
            ₹{price} each
          </span>
        </div>

        <div className="cart-item-bottom">
          <div className="cart-quantity">
            <button
              onClick={() =>
                dispatch(
                  decreaseQuantity(id)
                )
              }
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              onClick={() =>
                dispatch(
                  increaseQuantity(id)
                )
              }
            >
              +
            </button>
          </div>

          <h2>
            ₹
            {(
              price * quantity
            ).toFixed(2)}
          </h2>
        </div>
      </div>
    </article>
  );
};

export default CartItem;