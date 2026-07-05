import { Link } from 'react-router-dom';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  addToCart,
} from '../store/cartSlice';

import {
  removeFromWishlist,
  moveWishlistToCart,
} from '../store/wishlistSlice';

const Wishlist = () => {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) =>
      state.wishlist.wishlistItems
  );

  /* =========================
     MOVE TO CART
  ========================= */

  const handleMoveToCart = (
    product
  ) => {
    dispatch(
      addToCart({
        ...product,
        quantity: 1,
      })
    );

    dispatch(
      moveWishlistToCart(
        product.id
      )
    );
  };

  /* =========================
     REMOVE ITEM
  ========================= */

  const handleRemove = (
    productId
  ) => {
    dispatch(
      removeFromWishlist(
        productId
      )
    );
  };

  /* =========================
     EMPTY STATE
  ========================= */

  if (!wishlistItems.length) {
    return (
      <main className="wishlist-page">
        <div className="container">
          <section className="empty-wishlist">
            <div className="empty-wishlist-icon">
              ❤
            </div>

            <h1>
              Your Wishlist Is Empty
            </h1>

            <p>
              Save products you love
              and access them anytime.
            </p>

            <Link
              to="/products"
              className="browse-products-btn"
            >
              Browse Products
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="wishlist-page">
      <div className="container">
        {/* Header */}

        <section className="wishlist-header">
          <div>
            <span className="section-label">
              YOUR WISHLIST
            </span>

            <h1>Saved Products</h1>
          </div>

          <div className="wishlist-counter">
            {wishlistItems.length}{' '}
            Items
          </div>
        </section>

        {/* Wishlist Grid */}

        <section className="wishlist-grid">
          {wishlistItems.map(
            (product) => (
              <article
                key={product.id}
                className="wishlist-card"
              >
                {/* Image */}

                <div className="wishlist-image-wrapper">
                  <img
                    src={
                      product.thumbnail
                    }
                    alt={product.title}
                    className="wishlist-image"
                  />

                  <button
                    className="wishlist-remove-btn"
                    onClick={() =>
                      handleRemove(
                        product.id
                      )
                    }
                  >
                    ✕
                  </button>
                </div>

                {/* Content */}

                <div className="wishlist-content">
                  <span className="wishlist-category">
                    {
                      product.category
                    }
                  </span>

                  <h3>
                    {product.title}
                  </h3>

                  <p>
                    {product.description.slice(
                      0,
                      90
                    )}
                    ...
                  </p>

                  <div className="wishlist-meta">
                    <span>
                      ⭐{' '}
                      {
                        product.rating
                      }
                    </span>

                    <span>
                      Stock:{' '}
                      {
                        product.stock
                      }
                    </span>
                  </div>

                  <div className="wishlist-footer">
                    <h2>
                      ₹
                      {
                        product.price
                      }
                    </h2>

                    <div className="wishlist-actions">
                      <button
                        className="move-cart-btn"
                        onClick={() =>
                          handleMoveToCart(
                            product
                          )
                        }
                      >
                        Move To Cart
                      </button>

                      <Link
                        to={`/product/${product.id}`}
                        className="view-product-btn"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            )
          )}
        </section>
      </div>
    </main>
  );
};

export default Wishlist;