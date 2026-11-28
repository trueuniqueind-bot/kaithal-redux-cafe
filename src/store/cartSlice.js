import { createSlice } from '@reduxjs/toolkit';

function updateAutoDiscount(state) {
  const itemCount = state.items.length;
  const subtotal = state.items.reduce((sum, item) => sum + item.price, 0);

  if (itemCount >= 5) {
    state.discount = 50;
  } else if (subtotal > 500) {
    state.discount = 20;
  } else {
    state.discount = 0;
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    discount: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      state.items.push(action.payload);
      updateAutoDiscount(state);
    },
    removeFromCart: (state, action) => {
      state.items.splice(action.payload, 1);
      updateAutoDiscount(state);
    },
    clearCart: (state) => {
      state.items = [];
      state.discount = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
