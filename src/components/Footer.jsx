import React from "react";
import { Headphones } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div><Headphones size={17} /> <strong>soundspace</strong></div>
      <span>Discover sounds. Find your space.</span>
      <span>© 2026 SoundSpace</span>
    </footer>
  )
}