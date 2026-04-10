import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentUser: null,
  loading: true,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.currentUser = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    logout: (state) => {
      state.currentUser = null;
    }
  }
});

export const { setUser, setLoading, logout } = userSlice.actions;
export default userSlice.reducer;
