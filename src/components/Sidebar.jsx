import React from "react";
import { Compass, Heart, Library, Music2, Radio } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Sidebar({ menuOpen, closeMenu }) {
  const favourites = useSelector((state) => state.favourites.items);
  const playlists = useSelector((state) => state.playlists.items);

  return (
    <>
      <div className={`sidebar-backdrop ${menuOpen ? "show" : ""}`} onClick={closeMenu}></div>
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="side-group">
          <p className="side-label">MENU</p>
          <NavLink to="/" end onClick={closeMenu}><Compass size={18} /> Discover</NavLink>
          <NavLink to="/library" onClick={closeMenu}><Library size={18} /> Your Library</NavLink>
        </div>
        <div className="side-group">
          <p className="side-label">YOUR COLLECTION</p>
          <NavLink to="/library?tab=favourites" onClick={closeMenu}><Heart size={18} /> Favourites <span className="side-count">{favourites.length}</span></NavLink>
          <NavLink to="/library?tab=playlists" onClick={closeMenu}><Music2 size={18} /> Playlists <span className="side-count">{playlists.length}</span></NavLink>
          <NavLink to="/library?tab=recent" onClick={closeMenu}><Radio size={18} /> Recently played</NavLink>
        </div>
        <div className="sidebar-note">
          <div className="note-icon"><HeadphonesIcon /></div>
          <strong>Find your frequency.</strong>
          <p>A little music can change the whole mood.</p>
        </div>
      </aside>
    </>
  );
}

function HeadphonesIcon() {
  return <Radio size={20} />;
}
