import { createSlice, nanoid } from "@reduxjs/toolkit";

const playlistSlice = createSlice({
  name: "playlists",
  initialState: { items: [] },
  reducers: {
    createPlaylist: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (name) => ({
        payload: { id: nanoid(), name: name.trim(), songs: [], createdAt: Date.now() }
      })
    },
    deletePlaylist: (state, action) => {
      state.items = state.items.filter((playlist) => playlist.id !== action.payload);
    },
    addSongToPlaylist: (state, action) => {
      const playlist = state.items.find((item) => item.id === action.payload.playlistId);
      if (playlist && !playlist.songs.some((song) => song.id === action.payload.song.id)) {
        playlist.songs.push(action.payload.song);
      }
    },
    removeSongFromPlaylist: (state, action) => {
      const playlist = state.items.find((item) => item.id === action.payload.playlistId);
      if (playlist) {
        playlist.songs = playlist.songs.filter((song) => song.id !== action.payload.songId);
      }
    }
  }
});

export const {
  createPlaylist,
  deletePlaylist,
  addSongToPlaylist,
  removeSongFromPlaylist
} = playlistSlice.actions;

export default playlistSlice.reducer;
