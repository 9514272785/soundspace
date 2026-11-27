import React from "react";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MusicPlayer from "./components/MusicPlayer";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Library from "./pages/Library";
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return(
    <div className="app-shell">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <div className="app-layout">
        <Sidebar menuOpen={menuOpen} closeMenu={() => setMenuOpen(false)} />
        <main className="main-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="*" element={<Home />} />
          </Routes>
          <Footer />
        </main>
      </div>
      <MusicPlayer />
    </div>
  )
}
export default App