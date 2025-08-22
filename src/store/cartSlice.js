import { createSlice } from "@reduxjs/toolkit";

// Load cart from localStorage if it exists
const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

const initialState = {
  items: storedCart, // { product, quantity }
  total: storedCart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = { ...action.payload, id: Number(action.payload.id) }; // ensure id is number
      const existing = state.items.find((item) => Number(item.product.id) === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }

      state.total = state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      const id = Number(action.payload);
      state.items = state.items.filter((item) => Number(item.product.id) !== id);
      state.total = state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => Number(i.product.id) === Number(id));
      if (item) item.quantity = quantity;

      state.total = state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      localStorage.setItem("cart", JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;

      localStorage.removeItem("cart");
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
