import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import songReducer from "../redux/songSlice";
import playerReducer from "../redux/playerSlice";
import playlistReducer from "../redux/playlistSlice";
import favouriteReducer from "../redux/favouriteSlice";
import libraryReducer from "../redux/librarySlice";

const rootReducer = combineReducers({
  songs: songReducer,
  player: playerReducer,
  playlists: playlistReducer,
  favourites: favouriteReducer,
  library: libraryReducer
});

const persistConfig = {
  key: "soundspace",
  version: 1,
  storage,
  whitelist: ["playlists", "favourites", "library"]
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    })
});

export const persistor = persistStore(store);
