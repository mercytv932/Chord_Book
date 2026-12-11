import { useState } from "react";
import SongCard from "../components/SongCard";
import type { Song } from "../types/Song";

interface Props {
  songs: Song[];
  toggleFavorite: (id: string) => void;
}

function Favorites({ songs, toggleFavorite }: Props) {
  const [searchFavorites, setSearchFavorites] = useState("");

  //Go through all the songs and keep only the ones whose isFavorite is true.
  const favoriteSongs = songs.filter((song) => song.isFavorite);

  const filteredFavoriteSongs = favoriteSongs.filter(
    (song) =>
      song.songName.toLowerCase().includes(searchFavorites.toLowerCase()) ||
      song.songArtist.toLowerCase().includes(searchFavorites.toLowerCase()),
  );

  function handleSearchFavorites(searchFavoritesValue: string) {
    setSearchFavorites(searchFavoritesValue);
  }
  return (
    <div className="favorites">
      <div className="favorites-header">
        {" "}
        <h1>Favorites</h1>
        <p>Your go to songs, always.</p>
      </div>

      <input
        type="text"
        placeholder="Search your favorites..."
        className="favorites-search"
        value={searchFavorites}
        onChange={(e) => handleSearchFavorites(e.target.value)}
      />

      <div className="favorites-songs">
        {filteredFavoriteSongs.map((song) => (
          <SongCard
            key={song.id}
            songName={song.songName}
            songArtist={song.songArtist}
            songKey={song.songKey}
            chordProgression={song.chordProgression}
            isFavorite={song.isFavorite}
            onToggleFavorite={() => toggleFavorite(song.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Favorites;

// The song card belongs here
