import { Link } from "react-router-dom";
import SongCard from "../components/SongCard";
import type { Song } from "../types/Song";
import { useState } from "react";
//sample data songs
const sampleSongs: Song[] = [
  {
    id: "1",
    songName: "Amazing Grace",
    songArtist: "John Newton",
    songKey: "G",
    chordProgression: "G - C - D - G",
    isFavorite: false,
  },

  {
    id: "2",
    songName: "How Great Art Thou",
    songArtist: "Stuart Hine",
    songKey: "C",
    chordProgression: "C - F - G - C",
    isFavorite: false,
  },
];

function MySongs() {
  const [search, setSearch] = useState("");
  const [songs, setSongs] = useState<Song[]>(sampleSongs)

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

  //toggleFavorite songs function
  function toggleFavorite (id: string){
    setSongs((prevSongs) => prevSongs.map((song) =>
      song.id === id ? { ... song, isFavorite: !song.isFavorite} :song
    )
  )
  }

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
            key={song.id}
            songName={song.songName}
            songArtist={song.songArtist}
            songKey={song.songKey}
            chordProgression={song.chordProgression}

            isFavorite={song.isFavorite}onToggleFavorite={() => toggleFavorite(song.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default MySongs;
//Song card will be here
