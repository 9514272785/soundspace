import { createSlice } from "@reduxjs/toolkit";

const librarySlice = createSlice({
  name: "library",
  initialState: { recentlyPlayed: [] },
  reducers: {
    addRecentlyPlayed: (state, action) => {
      state.recentlyPlayed = [
        action.payload,
        ...state.recentlyPlayed.filter((song) => song.id !== action.payload.id)
      ].slice(0, 12);
    },
    clearRecentlyPlayed: (state) => {
      state.recentlyPlayed = [];
    }
  }
});

export const { addRecentlyPlayed, clearRecentlyPlayed } = librarySlice.actions;
export default librarySlice.reducer;
