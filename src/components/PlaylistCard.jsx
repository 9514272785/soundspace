import React from "react";
import { ListMusic, Music2, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { deletePlaylist } from "../redux/playlistSlice";

export default function PlaylistCard({ playlist }) {
  const dispatch = useDispatch();

  return (
    <article className="playlist-card">
      <div className="playlist-art"><ListMusic size={30} /></div>
      <div className="playlist-details">
        <h3>{playlist.name}</h3>
        <p><Music2 size={14} /> {playlist.songs.length} songs</p>
      </div>
      <button className="icon-button delete-playlist" onClick={() => dispatch(deletePlaylist(playlist.id))} aria-label={`Delete ${playlist.name}`}>
        <Trash2 size={17} />
      </button>
    </article>
  );
}
