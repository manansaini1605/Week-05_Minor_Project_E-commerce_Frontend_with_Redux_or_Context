import {
  createAsyncThunk,
  createSlice,
} from '@reduxjs/toolkit';

import {
  fetchAllProducts,
  fetchSingleProduct,
  fetchCategories,
  searchProducts,
  fetchProductsByCategory,
} from '../services/api';

/* =========================================
   ASYNC THUNKS
========================================= */

export const getProducts =
  createAsyncThunk(
    'products/getProducts',
    async (_, thunkAPI) => {
      try {
        const response =
          await fetchAllProducts();

        return response.products;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.message
        );
      }
    }
  );

export const getProductDetails =
  createAsyncThunk(
    'products/getProductDetails',
    async (productId, thunkAPI) => {
      try {
        return await fetchSingleProduct(
          productId
        );
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.message
        );
      }
    }
  );

export const getCategories =
  createAsyncThunk(
    'products/getCategories',
    async (_, thunkAPI) => {
      try {
        return await fetchCategories();
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.message
        );
      }
    }
  );

export const searchAllProducts =
  createAsyncThunk(
    'products/searchProducts',
    async (query, thunkAPI) => {
      try {
        const response =
          await searchProducts(query);

        return response.products;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.message
        );
      }
    }
  );

export const filterProductsByCategory =
  createAsyncThunk(
    'products/filterProductsByCategory',
    async (category, thunkAPI) => {
      try {
        const response =
          await fetchProductsByCategory(
            category
          );

        return response.products;
      } catch (error) {
        return thunkAPI.rejectWithValue(
          error.message
        );
      }
    }
  );

/* =========================================
   INITIAL STATE
========================================= */

const initialState = {
  products: [],
  filteredProducts: [],
  productDetails: null,
  categories: [],

  loading: false,
  error: null,

  searchQuery: '',
  selectedCategory: 'all',
  sortOption: 'default',

  recentlyViewed: JSON.parse(
    localStorage.getItem(
      'shopverse_recently_viewed'
    )
  ) || [],
};

/* =========================================
   SLICE
========================================= */

const productSlice = createSlice({
  name: 'products',

  initialState,

  reducers: {
    setSearchQuery: (
      state,
      action
    ) => {
      state.searchQuery =
        action.payload;
    },

    setSelectedCategory: (
      state,
      action
    ) => {
      state.selectedCategory =
        action.payload;
    },

    setSortOption: (
      state,
      action
    ) => {
      state.sortOption =
        action.payload;
    },

    clearProductError: (
      state
    ) => {
      state.error = null;
    },

    clearProductDetails: (
      state
    ) => {
      state.productDetails = null;
    },

    addRecentlyViewed: (
      state,
      action
    ) => {
      const product =
        action.payload;

      const existingProduct =
        state.recentlyViewed.find(
          (item) =>
            item.id === product.id
        );

      if (!existingProduct) {
        state.recentlyViewed.unshift(
          product
        );
      }

      state.recentlyViewed =
        state.recentlyViewed.slice(
          0,
          10
        );

      localStorage.setItem(
        'shopverse_recently_viewed',
        JSON.stringify(
          state.recentlyViewed
        )
      );
    },
  },

  extraReducers: (builder) => {
    builder

      /* ======================
         GET PRODUCTS
      ====================== */

      .addCase(
        getProducts.pending,
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )

      .addCase(
        getProducts.fulfilled,
        (state, action) => {
          state.loading = false;

          state.products =
            action.payload;

          state.filteredProducts =
            action.payload;
        }
      )

      .addCase(
        getProducts.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        }
      )

      /* ======================
         PRODUCT DETAILS
      ====================== */

      .addCase(
        getProductDetails.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        getProductDetails.fulfilled,
        (state, action) => {
          state.loading = false;

          state.productDetails =
            action.payload;
        }
      )

      .addCase(
        getProductDetails.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        }
      )

      /* ======================
         CATEGORIES
      ====================== */

      .addCase(
        getCategories.fulfilled,
        (state, action) => {
          state.categories =
            action.payload;
        }
      )

      /* ======================
         SEARCH PRODUCTS
      ====================== */

      .addCase(
        searchAllProducts.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        searchAllProducts.fulfilled,
        (state, action) => {
          state.loading = false;

          state.filteredProducts =
            action.payload;
        }
      )

      .addCase(
        searchAllProducts.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        }
      )

      /* ======================
         CATEGORY FILTER
      ====================== */

      .addCase(
        filterProductsByCategory.pending,
        (state) => {
          state.loading = true;
        }
      )

      .addCase(
        filterProductsByCategory.fulfilled,
        (state, action) => {
          state.loading = false;

          state.filteredProducts =
            action.payload;
        }
      )

      .addCase(
        filterProductsByCategory.rejected,
        (state, action) => {
          state.loading = false;

          state.error =
            action.payload;
        }
      );
  },
});

/* =========================================
   ACTIONS
========================================= */

export const {
  setSearchQuery,
  setSelectedCategory,
  setSortOption,
  clearProductError,
  clearProductDetails,
  addRecentlyViewed,
} = productSlice.actions;

/* =========================================
   SELECTORS
========================================= */

export const selectProducts = (
  state
) => state.products.products;

export const selectFilteredProducts =
  (state) =>
    state.products.filteredProducts;

export const selectProductDetails =
  (state) =>
    state.products.productDetails;

export const selectCategories =
  (state) =>
    state.products.categories;

export const selectProductsLoading =
  (state) =>
    state.products.loading;

export const selectProductsError =
  (state) =>
    state.products.error;

export const selectRecentlyViewed =
  (state) =>
    state.products.recentlyViewed;

/* =========================================
   EXPORT
========================================= */

export default productSlice.reducer;