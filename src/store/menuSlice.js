import { createSlice } from '@reduxjs/toolkit';

const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    items: [
      { id: 'espresso', name: 'Espresso', category: 'hot', price: 120, desc: 'Bold single-origin roasted shot.' },
      { id: 'latte', name: 'Caffe Latte', category: 'hot', price: 180, desc: 'Silky steamed milk over rich espresso.' },
      { id: 'cold-coffee', name: 'Cold Coffee', category: 'cold', price: 160, desc: 'Chilled blended coffee with creamy froth.' },
      { id: 'iced-mocha', name: 'Iced Mocha', category: 'cold', price: 190, desc: 'Espresso, dark chocolate & chilled milk over ice.' },
      { id: 'brownie', name: 'Walnut Brownie', category: 'bakery', price: 150, desc: 'Warm dark chocolate brownie with roasted walnuts.' },
    ],
  },
  reducers: {
    addMenuItem: (state, action) => {
      state.items.push(action.payload);
    },
    deleteMenuItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addMenuItem, deleteMenuItem } = menuSlice.actions;
export default menuSlice.reducer;
