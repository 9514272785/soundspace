import React from "react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Clock3, Heart, LibraryBig, Music2, Trash2 } from "lucide-react";
import MusicCard from "../components/MusicCard";
import PlaylistCard from "../components/PlaylistCard";
import { clearFavourites } from "../redux/favouriteSlice";
import { clearRecentlyPlayed } from "../redux/librarySlice";

export default function Library() {
  const [params, setParams] = useSearchParams();
  const dispatch = useDispatch();
  const favourites = useSelector((state) => state.favourites.items);
  const recentlyPlayed = useSelector((state) => state.library.recentlyPlayed);
  const playlists = useSelector((state) => state.playlists.items);
  const activeTab = params.get("tab") || "recent";

  const tabs = [
    { id: "recent", label: "Recently played", icon: Clock3, count: recentlyPlayed.length },
    { id: "favourites", label: "Favourites", icon: Heart, count: favourites.length },
    { id: "playlists", label: "Playlists", icon: Music2, count: playlists.length }
  ];

  const activeSongs = useMemo(() => {
    if (activeTab === "favourites") return favourites;
    return recentlyPlayed;
  }, [activeTab, favourites, recentlyPlayed]);

  return (
    <div className="page-content library-page">
      <div className="library-hero">
        <div className="library-icon"><LibraryBig size={28} /></div>
        <div><span className="eyebrow">YOUR PERSONAL COLLECTION</span><h1>Your library</h1><p>Everything you have saved, loved and listened to.</p></div>
      </div>

      <div className="library-tabs">
        {tabs.map(({ id, label, icon: Icon, count }) => (
          <button key={id} className={`library-tab ${activeTab === id ? "active" : ""}`} onClick={() => setParams({ tab: id })}>
            <Icon size={17} /> {label} <span>{count}</span>
          </button>
        ))}
      </div>

      {activeTab === "playlists" ? (
        <section className="content-section">
          <div className="section-heading"><div><span className="eyebrow">YOUR MIXES</span><h2>Playlists</h2></div></div>
          {playlists.length ? <div className="playlist-grid">{playlists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} />)}</div> : <div className="empty-library"><Music2 size={30} /><h3>No playlists yet</h3><p>Create your first playlist from the Home page.</p></div>}
        </section>
      ) : (
        <section className="content-section">
          <div className="section-heading">
            <div><span className="eyebrow">{activeTab === "favourites" ? "THE ONES YOU LOVE" : "PICK UP WHERE YOU LEFT OFF"}</span><h2>{activeTab === "favourites" ? "Favourite tracks" : "Recently played"}</h2></div>
            {activeSongs.length > 0 && <button className="clear-action" onClick={() => activeTab === "favourites" ? dispatch(clearFavourites()) : dispatch(clearRecentlyPlayed())}><Trash2 size={15} /> Clear</button>}
          </div>
          {activeSongs.length ? <div className="music-grid">{activeSongs.map((song) => <MusicCard key={song.id} song={song} />)}</div> : <div className="empty-library"><Heart size={30} /><h3>Nothing here just yet</h3><p>{activeTab === "favourites" ? "Tap the heart on a track to save it here." : "Play a track and it will appear here."}</p></div>}
        </section>
      )}
    </div>
  );
}
