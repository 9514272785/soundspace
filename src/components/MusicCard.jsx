import React from "react";
import { Heart, Play, Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentSong } from "../redux/playerSlice";
import { toggleFavourite } from "../redux/favouriteSlice";
import { addRecentlyPlayed } from "../redux/librarySlice";
import { addSongToPlaylist } from "../redux/playlistSlice";

export default function MusicCard({ song }) {
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.items);
  const playlists = useSelector((state) => state.playlists.items);
  const isFavourite = favourites.some((item) => item.id === song.id);

  const playSong = () => {
    dispatch(setCurrentSong(song));
    dispatch(addRecentlyPlayed(song));
  };

  const addToPlaylist = () => {
    if (!playlists.length) {
      window.alert("Create a playlist in Your Library first.");
      return;
    }
    dispatch(addSongToPlaylist({ playlistId: playlists[0].id, song }));
    window.alert(`Added to ${playlists[0].name}`);
  };

  return (
    <article className="music-card">
      <div className="cover-wrap">
        <img src={song.image} alt={`${song.title} cover`} loading="lazy" />
        <button className="cover-play" onClick={playSong} aria-label={`Play ${song.title}`}><Play size={20} fill="currentColor" /></button>
        <button className={`favourite-button ${isFavourite ? "selected" : ""}`} onClick={() => dispatch(toggleFavourite(song))} aria-label="Toggle favourite">
          <Heart size={17} fill={isFavourite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="music-card-info">
        <div className="music-card-copy">
          <h3>{song.title}</h3>
          <p>{song.artist}</p>
        </div>
        <button className="add-button" onClick={addToPlaylist} title="Add to first playlist"><Plus size={17} /></button>
      </div>
      <div className="music-card-meta"><span>{song.genre}</span><span>{song.duration}</span></div>
    </article>
  );
}
