import { Link } from "react-router-dom";
import SongCard from "../components/SongCard";
import type { Song } from "../types/Song";
import { useState } from "react";

interface Props {
  songs: Song[];
  toggleFavorite: (id: string) => void;
  deleteSong: (id: string) => void;
}

function MySongs({ songs, toggleFavorite, deleteSong }: Props) {
  const [search, setSearch] = useState("");

  //handle search input
  function handleSearch(searchValue: string) {
    setSearch(searchValue);
  }

  //handle search filter
  const filteredSongs = songs.filter(
    (song) =>
      song.songName.toLowerCase().includes(search.toLowerCase()) ||
      song.songArtist.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="my-songs">
      <div className="songs-header-container">
        <div className="songs-header-texts">
          <h1>My Songs</h1>
          <p>Your personal chord library.</p>
        </div>
        <Link to="/songs/new" className="add-song-button">
          + Add Song
        </Link>
      </div>
      <input
        type="text"
        className="search-songs"
        placeholder=" Search by song or artist..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <div className="songs-grid">
        {filteredSongs.map((song) => (
          <SongCard
            id={song.id}
            key={song.id}
            songName={song.songName}
            songArtist={song.songArtist}
            songKey={song.songKey}
            chordProgression={song.chordProgression}
            isFavorite={song.isFavorite}
            onToggleFavorite={() => toggleFavorite(song.id)}
            onDelete={()=> deleteSong(song.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default MySongs;
