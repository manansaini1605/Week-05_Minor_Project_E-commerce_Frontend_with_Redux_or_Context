import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { addToCart } from '../store/cartSlice';
import { addToWishlist } from '../store/wishlistSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const {
    id,
    title,
    thumbnail,
    category,
    price,
    discountPercentage,
    rating,
    stock,
    description,
  } = product;

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const handleWishlist = () => {
    dispatch(addToWishlist(product));
  };

  return (
    <article className="product-card">
      <div className="product-card-image-wrapper">
        <img
          src={thumbnail}
          alt={title}
          className="product-card-image"
        />

        <span className="discount-badge">
          -{Math.round(discountPercentage)}%
        </span>

        <button
          className="wishlist-btn"
          onClick={handleWishlist}
        >
          ♡
        </button>
      </div>

      <div className="product-card-content">
        <span className="product-category-name">
          {category}
        </span>

        <h3>{title}</h3>

        <p className="product-description">
          {description.slice(0, 70)}...
        </p>

        <div className="product-rating-stock">
          <span>⭐ {rating}</span>

          <span
            className={
              stock > 0
                ? 'in-stock'
                : 'out-stock'
            }
          >
            {stock > 0
              ? 'In Stock'
              : 'Out of Stock'}
          </span>
        </div>

        <div className="product-card-footer">
          <h2>₹{price}</h2>

          <div className="product-actions">
            <button
              onClick={handleAddToCart}
            >
              Add
            </button>

            <Link to={`/product/${id}`}>
              Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;