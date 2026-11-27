import React from "react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, AudioWaveform, Plus, Sparkles } from "lucide-react";
import { fetchSongs } from "../redux/songSlice";
import { createPlaylist } from "../redux/playlistSlice";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import MusicCard from "../components/MusicCard";
import PlaylistCard from "../components/PlaylistCard";
import Modal from "../components/Modal";

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading, error, search, selectedGenre } = useSelector((state) => state.songs);
  const playlists = useSelector((state) => state.playlists.items);
  const favourites = useSelector((state) => state.favourites.items);
  const [modalOpen, setModalOpen] = useState(false);
  const [playlistName, setPlaylistName] = useState("");

  useEffect(() => {
    if (!items.length) dispatch(fetchSongs());
  }, [dispatch, items.length]);

  const filteredSongs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return items.filter((song) => {
      const matchesGenre = selectedGenre === "All" || song.genre === selectedGenre;
      const matchesSearch = !term || [song.title, song.artist, song.album, song.genre]
        .some((value) => value.toLowerCase().includes(term));
      return matchesGenre && matchesSearch;
    });
  }, [items, search, selectedGenre]);

  const submitPlaylist = (event) => {
    event.preventDefault();
    if (!playlistName.trim()) return;
    dispatch(createPlaylist(playlistName));
    setPlaylistName("");
    setModalOpen(false);
  };

  return (
    <div className="page-content">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow"><Sparkles size={14} /> YOUR DAILY SOUNDTRACK</span>
          <h1>Find the sound<br />of <span>your moment.</span></h1>
          <p>Explore new sounds, revisit old favourites, and make every moment yours.</p>
          <a href="#music-grid" className="banner-link">Explore music <ArrowRight size={17} /></a>
        </div>
        <div className="banner-visual">
          <div className="orb orb-one"></div><div className="orb orb-two"></div>
          <AudioWaveform className="banner-wave" size={112} strokeWidth={1.1} />
          <span className="visual-label">PRESS PLAY<br />FEEL EVERYTHING</span>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">A LITTLE DISCOVERY</span><h2>Explore music</h2></div>
          <span className="section-count">{filteredSongs.length} TRACKS</span>
        </div>
        <SearchBar />
        <GenreFilter />
        {loading && <p className="empty-state">Loading your music collection...</p>}
        {error && <p className="empty-state">{error}</p>}
        {!loading && !filteredSongs.length && <p className="empty-state">No tracks found. Try another search or genre.</p>}
        <div className="music-grid" id="music-grid">
          {filteredSongs.map((song) => <MusicCard key={song.id} song={song} />)}
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">MAKE IT YOURS</span><h2>Your playlists</h2></div>
          <button className="text-action" onClick={() => setModalOpen(true)}><Plus size={17} /> Create playlist</button>
        </div>
        {playlists.length ? (
          <div className="playlist-grid">{playlists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} />)}</div>
        ) : (
          <div className="create-playlist-empty"><div className="empty-icon"><Plus size={23} /></div><div><strong>Your playlists start here</strong><p>Collect tracks and build a soundtrack for every mood.</p></div><button className="outline-button" onClick={() => setModalOpen(true)}>Create playlist</button></div>
        )}
      </section>

      <section className="mini-stats">
        <div><span>FAVOURITES</span><strong>{favourites.length.toString().padStart(2, "0")}</strong><p>Songs you love</p></div>
        <div><span>PLAYLISTS</span><strong>{playlists.length.toString().padStart(2, "0")}</strong><p>Your personal mixes</p></div>
        <div><span>THE COLLECTION</span><strong>{items.length.toString().padStart(2, "0")}</strong><p>Sounds to explore</p></div>
      </section>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create a playlist">
        <form className="modal-form" onSubmit={submitPlaylist}>
          <label htmlFor="playlist-name">Playlist name</label>
          <input id="playlist-name" autoFocus value={playlistName} onChange={(event) => setPlaylistName(event.target.value)} placeholder="e.g. Late night drives" maxLength={35} />
          <button className="primary-button" type="submit">Create playlist</button>
        </form>
      </Modal>
    </div>
  );
}
