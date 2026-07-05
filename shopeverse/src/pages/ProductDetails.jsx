import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  useNavigate,
  useParams,
} from 'react-router-dom';

import {
  addToCart,
} from '../store/cartSlice';

import {
  addToWishlist,
} from '../store/wishlistSlice';

import {
  getProductDetails,
  getProducts,
} from '../store/productSlice';

import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const {
    productDetails,
    products,
    loading,
    error,
  } = useSelector(
    (state) => state.products
  );

  const [activeImage, setActiveImage] =
    useState('');

  const [quantity, setQuantity] =
    useState(1);

  useEffect(() => {
    dispatch(getProductDetails(id));

    if (!products.length) {
      dispatch(getProducts());
    }
  }, [dispatch, id, products.length]);

  useEffect(() => {
    if (
      productDetails?.images?.length
    ) {
      setActiveImage(
        productDetails.images[0]
      );
    }
  }, [productDetails]);

  /* ==========================
     RELATED PRODUCTS
  ========================== */

  const relatedProducts =
    useMemo(() => {
      if (!productDetails) {
        return [];
      }

      return products
        .filter(
          (product) =>
            product.category ===
              productDetails.category &&
            product.id !==
              productDetails.id
        )
        .slice(0, 4);
    }, [products, productDetails]);

  /* ==========================
     QUANTITY
  ========================== */

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) =>
      prev > 1 ? prev - 1 : 1
    );
  };

  /* ==========================
     CART
  ========================== */

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...productDetails,
        quantity,
      })
    );
  };

  /* ==========================
     BUY NOW
  ========================== */

  const handleBuyNow = () => {
    dispatch(
      addToCart({
        ...productDetails,
        quantity,
      })
    );

    navigate('/cart');
  };

  /* ==========================
     WISHLIST
  ========================== */

  const handleWishlist = () => {
    dispatch(
      addToWishlist(productDetails)
    );
  };

  /* ==========================
     LOADING
  ========================== */

  if (loading) {
    return (
      <main className="product-details-page">
        <div className="container">
          <div className="details-state">
            <h2>
              Loading product details...
            </h2>
          </div>
        </div>
      </main>
    );
  }

  /* ==========================
     ERROR
  ========================== */

  if (error) {
    return (
      <main className="product-details-page">
        <div className="container">
          <div className="details-state error-state">
            <h2>
              Failed to load product
            </h2>

            <p>{error}</p>

            <button
              onClick={() =>
                dispatch(
                  getProductDetails(
                    id
                  )
                )
              }
            >
              Retry
            </button>
          </div>
        </div>
      </main>
    );
  }

  /* ==========================
     EMPTY
  ========================== */

  if (!productDetails) {
    return null;
  }

  return (
    <main className="product-details-page">
      <div className="container">
        <section className="product-details-container">
          {/* Gallery */}

          <div className="gallery-section">
            <div className="main-image-wrapper">
              <img
                src={activeImage}
                alt={
                  productDetails.title
                }
                className="main-product-image"
              />

              <button
                className="details-wishlist-btn"
                onClick={
                  handleWishlist
                }
              >
                ♡
              </button>
            </div>

            <div className="thumbnail-gallery">
              {productDetails.images.map(
                (image, index) => (
                  <button
                    key={index}
                    className={`thumbnail-btn ${
                      activeImage ===
                      image
                        ? 'active-thumbnail'
                        : ''
                    }`}
                    onClick={() =>
                      setActiveImage(
                        image
                      )
                    }
                  >
                    <img
                      src={image}
                      alt={`Product ${index}`}
                    />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Product Info */}

          <div className="details-content">
            <span className="details-category">
              {
                productDetails.category
              }
            </span>

            <h1>
              {productDetails.title}
            </h1>

            <div className="details-rating">
              <span>
                ⭐{' '}
                {
                  productDetails.rating
                }
              </span>

              <span>
                120+ Reviews
              </span>
            </div>

            <div className="details-price-wrapper">
              <h2>
                ₹
                {
                  productDetails.price
                }
              </h2>

              <span className="details-discount">
                -
                {Math.round(
                  productDetails.discountPercentage
                )}
                % OFF
              </span>
            </div>

            <p className="details-description">
              {
                productDetails.description
              }
            </p>

            <div className="details-meta">
              <div>
                <span>Brand</span>

                <strong>
                  {
                    productDetails.brand
                  }
                </strong>
              </div>

              <div>
                <span>
                  Availability
                </span>

                <strong
                  className={
                    productDetails.stock >
                    0
                      ? 'stock-available'
                      : 'stock-unavailable'
                  }
                >
                  {productDetails.stock >
                  0
                    ? 'In Stock'
                    : 'Out of Stock'}
                </strong>
              </div>
            </div>

            {/* Quantity */}

            <div className="quantity-section">
              <h4>Quantity</h4>

              <div className="quantity-selector">
                <button
                  onClick={
                    decreaseQuantity
                  }
                >
                  −
                </button>

                <span>
                  {quantity}
                </span>

                <button
                  onClick={
                    increaseQuantity
                  }
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}

            <div className="details-actions">
              <button
                className="add-cart-btn"
                onClick={
                  handleAddToCart
                }
              >
                Add To Cart
              </button>

              <button
                className="buy-now-btn"
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>
          </div>
        </section>

        {/* Related Products */}

        {relatedProducts.length >
          0 && (
          <section className="related-products-section">
            <div className="section-header">
              <div>
                <span className="section-label">
                  RELATED PRODUCTS
                </span>

                <h2>
                  You May Also Like
                </h2>
              </div>
            </div>

            <div className="related-products-grid">
              {relatedProducts.map(
                (product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                )
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default ProductDetails;