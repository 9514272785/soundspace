import React from "react";
import { Search, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../redux/songSlice";

export default function SearchBar() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.songs.search);

  return (
    <div className="search-box">
      <Search size={19} />
      <input
        value={search}
        onChange={(event) => dispatch(setSearch(event.target.value))}
        placeholder="Search songs, artists or albums..."
        aria-label="Search music"
      />
      {search && <button className="clear-search" onClick={() => dispatch(setSearch(""))} aria-label="Clear search"><X size={17} /></button>}
      <kbd>⌘ K</kbd>
    </div>
  );
}
