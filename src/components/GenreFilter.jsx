import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGenre } from "../redux/songSlice";

const genres = ["All", "Electronic", "Pop", "Indie", "Ambient", "Synthwave", "Chill", "Alternative"];

export default function GenreFilter() {
  const dispatch = useDispatch();
  const selectedGenre = useSelector((state) => state.songs.selectedGenre);

  return (
    <div className="genre-list">
      {genres.map((genre) => (
        <button
          key={genre}
          className={`genre-chip ${selectedGenre === genre ? "active" : ""}`}
          onClick={() => dispatch(setGenre(genre))}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
