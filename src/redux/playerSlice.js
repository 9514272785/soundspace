import { createSlice } from "@reduxjs/toolkit";

const playerSlice = createSlice({
  name: "player",
  initialState: {
    currentSong: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.7,
    shuffle: false,
    repeat: false
  },
  reducers: {
    setCurrentSong: (state, action) => {
      state.currentSong = action.payload;
      state.currentTime = 0;
      state.duration = 0;
      state.isPlaying = Boolean(action.payload?.audio);
    },
    playMusic: (state) => {
      if (state.currentSong?.audio) state.isPlaying = true;
    },
    pauseMusic: (state) => {
      state.isPlaying = false;
    },
    setCurrentTime: (state, action) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action) => {
      state.duration = action.payload;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle;
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat;
    }
  }
});

export const {
  setCurrentSong,
  playMusic,
  pauseMusic,
  setCurrentTime,
  setDuration,
  setVolume,
  toggleShuffle,
  toggleRepeat
} = playerSlice.actions;

export default playerSlice.reducer;
