import {
  createSlice,
} from '@reduxjs/toolkit';

/* =========================================
   LOCAL STORAGE
========================================= */

const getCartFromStorage = () => {
  const savedCart =
    localStorage.getItem(
      'shopverse_cart'
    );

  return savedCart
    ? JSON.parse(savedCart)
    : [];
};

const saveCartToStorage = (
  cartItems
) => {
  localStorage.setItem(
    'shopverse_cart',
    JSON.stringify(cartItems)
  );
};

/* =========================================
   INITIAL STATE
========================================= */

const initialState = {
  cartItems:
    getCartFromStorage(),
};

/* =========================================
   SLICE
========================================= */

const cartSlice = createSlice({
  name: 'cart',

  initialState,

  reducers: {
    addToCart: (
      state,
      action
    ) => {
      const product =
        action.payload;

      const existingProduct =
        state.cartItems.find(
          (item) =>
            item.id === product.id
        );

      if (existingProduct) {
        existingProduct.quantity +=
          product.quantity || 1;
      } else {
        state.cartItems.push({
          ...product,
          quantity:
            product.quantity || 1,
        });
      }

      saveCartToStorage(
        state.cartItems
      );
    },

    removeFromCart: (
      state,
      action
    ) => {
      state.cartItems =
        state.cartItems.filter(
          (item) =>
            item.id !==
            action.payload
        );

      saveCartToStorage(
        state.cartItems
      );
    },

    increaseQuantity: (
      state,
      action
    ) => {
      const item =
        state.cartItems.find(
          (product) =>
            product.id ===
            action.payload
        );

      if (item) {
        item.quantity += 1;
      }

      saveCartToStorage(
        state.cartItems
      );
    },

    decreaseQuantity: (
      state,
      action
    ) => {
      const item =
        state.cartItems.find(
          (product) =>
            product.id ===
            action.payload
        );

      if (
        item &&
        item.quantity > 1
      ) {
        item.quantity -= 1;
      }

      saveCartToStorage(
        state.cartItems
      );
    },

    clearCart: (state) => {
      state.cartItems = [];

      saveCartToStorage([]);
    },
  },
});

/* =========================================
   ACTIONS
========================================= */

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

/* =========================================
   SELECTORS
========================================= */

export const selectCartItems = (
  state
) => state.cart.cartItems;

export const selectCartCount = (
  state
) =>
  state.cart.cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

export const selectCartSubtotal =
  (state) =>
    state.cart.cartItems.reduce(
      (total, item) =>
        total +
        item.price *
          item.quantity,
      0
    );

/* =========================================
   EXPORT
========================================= */

export default cartSlice.reducer;