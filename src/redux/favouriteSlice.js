import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
  name: "favourites",
  initialState: { items: [] },
  reducers: {
    toggleFavourite: (state, action) => {
      const exists = state.items.some((song) => song.id === action.payload.id);
      state.items = exists
        ? state.items.filter((song) => song.id !== action.payload.id)
        : [...state.items, action.payload];
    },
    clearFavourites: (state) => {
      state.items = [];
    }
  }
});

export const { toggleFavourite, clearFavourites } = favouriteSlice.actions;
export default favouriteSlice.reducer;
