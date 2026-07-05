import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SortDropdown from '../components/SortDropdown';
import Pagination from '../components/Pagination';

import {
  getProducts,
  getCategories,
} from '../store/productSlice';

const PRODUCTS_PER_PAGE = 8;

const Products = () => {
  const dispatch = useDispatch();

  const {
    products,
    categories,
    loading,
    error,
  } = useSelector(
    (state) => state.products
  );

  const [searchQuery, setSearchQuery] =
    useState('');

  const [
    selectedCategory,
    setSelectedCategory,
  ] = useState('all');

  const [sortOption, setSortOption] =
    useState('default');

  const [currentPage, setCurrentPage] =
    useState(1);

  useEffect(() => {
    dispatch(getProducts());

    dispatch(getCategories());
  }, [dispatch]);

  /* =========================
     FILTERED PRODUCTS
  ========================= */

  const filteredProducts =
    useMemo(() => {
      let updatedProducts = [
        ...products,
      ];

      /* Search */

      if (searchQuery.trim()) {
        updatedProducts =
          updatedProducts.filter(
            (product) =>
              product.title
                .toLowerCase()
                .includes(
                  searchQuery.toLowerCase()
                ) ||
              product.description
                .toLowerCase()
                .includes(
                  searchQuery.toLowerCase()
                )
          );
      }

      /* Category */

      if (
        selectedCategory !== 'all'
      ) {
        updatedProducts =
          updatedProducts.filter(
            (product) =>
              product.category ===
              selectedCategory
          );
      }

      /* Sorting */

      switch (sortOption) {
        case 'lowToHigh':
          updatedProducts.sort(
            (a, b) =>
              a.price - b.price
          );
          break;

        case 'highToLow':
          updatedProducts.sort(
            (a, b) =>
              b.price - a.price
          );
          break;

        case 'rating':
          updatedProducts.sort(
            (a, b) =>
              b.rating - a.rating
          );
          break;

        case 'az':
          updatedProducts.sort(
            (a, b) =>
              a.title.localeCompare(
                b.title
              )
          );
          break;

        case 'za':
          updatedProducts.sort(
            (a, b) =>
              b.title.localeCompare(
                a.title
              )
          );
          break;

        default:
          break;
      }

      return updatedProducts;
    }, [
      products,
      searchQuery,
      selectedCategory,
      sortOption,
    ]);

  /* =========================
     PAGINATION
  ========================= */

  const totalPages = Math.ceil(
    filteredProducts.length /
      PRODUCTS_PER_PAGE
  );

  const paginatedProducts =
    filteredProducts.slice(
      (currentPage - 1) *
        PRODUCTS_PER_PAGE,
      currentPage *
        PRODUCTS_PER_PAGE
    );

  const handlePageChange = (
    page
  ) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <main className="products-page">
      <div className="container">
        <div className="products-page-header">
          <div>
            <span className="section-label">
              SHOP PRODUCTS
            </span>

            <h1>
              Discover Premium Products
            </h1>
          </div>
        </div>

        {/* Controls */}

        <div className="products-controls">
          <SearchBar
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(
                event.target.value
              );

              setCurrentPage(1);
            }}
          />

          <CategoryFilter
            categories={categories}
            selectedCategory={
              selectedCategory
            }
            onCategoryChange={(
              event
            ) => {
              setSelectedCategory(
                event.target.value
              );

              setCurrentPage(1);
            }}
          />

          <SortDropdown
            sortOption={sortOption}
            onSortChange={(event) =>
              setSortOption(
                event.target.value
              )
            }
          />
        </div>

        {/* Loading */}

        {loading && (
          <div className="products-state">
            <h2>
              Loading products...
            </h2>
          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="products-state error-state">
            <h2>
              Failed To Load Products
            </h2>

            <p>{error}</p>

            <button
              onClick={() =>
                dispatch(
                  getProducts()
                )
              }
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty */}

        {!loading &&
          !error &&
          filteredProducts.length ===
            0 && (
            <div className="products-state">
              <h2>
                No products found
              </h2>

              <p>
                Try another search or
                category.
              </p>
            </div>
          )}

        {/* Grid */}

        {!loading &&
          !error &&
          filteredProducts.length >
            0 && (
            <>
              <ProductGrid
                products={
                  paginatedProducts
                }
              />

              <Pagination
                currentPage={
                  currentPage
                }
                totalPages={
                  totalPages
                }
                onPageChange={
                  handlePageChange
                }
              />
            </>
          )}
      </div>
    </main>
  );
};

export default Products;