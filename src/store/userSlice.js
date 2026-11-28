import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    name: 'Guest',
    isAdmin: false,
  },
  reducers: {
    loginAdmin: (state, action) => {
      state.name = action.payload;
      state.isAdmin = true;
    },
    logoutAdmin: (state) => {
      state.name = 'Guest';
      state.isAdmin = false;
    },
  },
});

export const { loginAdmin, logoutAdmin } = userSlice.actions;
export default userSlice.reducer;
