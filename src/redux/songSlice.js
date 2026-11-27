import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import songsData from "../data/songs";

export const fetchSongs = createAsyncThunk("songs/fetchSongs", async () => {
  return songsData;
});

const songSlice = createSlice({
  name: "songs",
  initialState: {
    items: [],
    loading: false,
    error: null,
    search: "",
    selectedGenre: "All"
  },
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setGenre: (state, action) => {
      state.selectedGenre = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchSongs.rejected, (state) => {
        state.loading = false;
        state.error = "Unable to load songs.";
      });
  }
});

export const { setSearch, setGenre } = songSlice.actions;
export default songSlice.reducer;
