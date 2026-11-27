# SoundSpace

A dark-themed, frontend-only React music discovery app using Redux Toolkit.

## Install and run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

GitHub Actions builds and publishes the app to `https://9514272785.github.io/soundspace/` whenever code is pushed to `main`.

## Included

- 2 pages: Home and Library
- 10 reusable components
- Redux Toolkit slices for songs, player, playlists, favourites and library
- Redux Persist for saved library data
- One custom hook: `useAudio`
- Search, genre filtering, favourites and playlist creation
- Audio player controls and progress bar
- Responsive layout

## Add your own audio

Put audio files in `public/music/`, then update the matching `audio` value in `src/data/songs.js`, for example:

```js
audio: "/soundspace/music/my-track.mp3"
```

The starter songs intentionally have empty audio paths. The interface and player controls are ready, but a song needs a valid audio file before it can play. Use audio you own or have permission to use.

## Project structure

- `src/components/` contains exactly 10 component files.
- `src/pages/` contains exactly 2 page files.
- `src/hooks/` contains exactly 1 custom hook.
- `src/redux/` contains the Redux slices.
