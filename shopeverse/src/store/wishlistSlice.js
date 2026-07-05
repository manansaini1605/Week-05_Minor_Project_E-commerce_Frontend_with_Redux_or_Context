import {
  createSlice,
} from '@reduxjs/toolkit';

/* =========================================
   LOCAL STORAGE
========================================= */

const getWishlistFromStorage =
  () => {
    const savedWishlist =
      localStorage.getItem(
        'shopverse_wishlist'
      );

    return savedWishlist
      ? JSON.parse(savedWishlist)
      : [];
  };

const saveWishlistToStorage = (
  wishlistItems
) => {
  localStorage.setItem(
    'shopverse_wishlist',
    JSON.stringify(
      wishlistItems
    )
  );
};

/* =========================================
   INITIAL STATE
========================================= */

const initialState = {
  wishlistItems:
    getWishlistFromStorage(),
};

/* =========================================
   SLICE
========================================= */

const wishlistSlice =
  createSlice({
    name: 'wishlist',

    initialState,

    reducers: {
      addToWishlist: (
        state,
        action
      ) => {
        const product =
          action.payload;

        const alreadyExists =
          state.wishlistItems.find(
            (item) =>
              item.id ===
              product.id
          );

        if (!alreadyExists) {
          state.wishlistItems.push(
            product
          );

          saveWishlistToStorage(
            state.wishlistItems
          );
        }
      },

      removeFromWishlist: (
        state,
        action
      ) => {
        state.wishlistItems =
          state.wishlistItems.filter(
            (item) =>
              item.id !==
              action.payload
          );

        saveWishlistToStorage(
          state.wishlistItems
        );
      },

      clearWishlist: (
        state
      ) => {
        state.wishlistItems = [];

        saveWishlistToStorage([]);
      },

      moveWishlistToCart: (
        state,
        action
      ) => {
        state.wishlistItems =
          state.wishlistItems.filter(
            (item) =>
              item.id !==
              action.payload
          );

        saveWishlistToStorage(
          state.wishlistItems
        );
      },
    },
  });

/* =========================================
   ACTIONS
========================================= */

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  moveWishlistToCart,
} = wishlistSlice.actions;

/* =========================================
   SELECTORS
========================================= */

export const selectWishlistItems =
  (state) =>
    state.wishlist.wishlistItems;

export const selectWishlistCount =
  (state) =>
    state.wishlist.wishlistItems
      .length;

/* =========================================
   EXPORT
========================================= */

export default wishlistSlice.reducer;