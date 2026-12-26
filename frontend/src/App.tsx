import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import type { Song } from "./types/Song";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import MySongs from "./pages/MySongs";
import SongDetails from "./pages/SongDetails";
import Favorites from "./pages/Favorites";
import AppLayout from "./components/AppLayout";
import AddSong from "./pages/AddSong";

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

function App() {
  const [songs, setSongs] = useState<Song[]>(sampleSongs);

  //add song fuction
  function addSong(newSong: Song) {
    setSongs((prevSongs) => [...prevSongs, newSong]);
  }
  //toggleFavorite songs function
  function toggleFavorite(id: string) {
    setSongs((prevSongs) =>
      prevSongs.map((song) =>
        song.id === id ? { ...song, isFavorite: !song.isFavorite } : song,
      ),
    );
  }

  // updateSong function to save song after edit
  function updateSong(updatedSong: Song) {
    setSongs((prevSongs) =>
      prevSongs.map((song) =>
        song.id === updatedSong.id ? updatedSong : song,
      ),
    );
  }

  // Delete song/songcard button function
  function deleteSong(id: string) {
    setSongs((prevSongs) => prevSongs.filter((song) => song.id !== id));
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<SignUp />}></Route>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<Home />}></Route>
          <Route
            path="songs/new"
            element={<AddSong addSong={addSong} />}
          ></Route>
          <Route
            path="/mysongs"
            element={
              <MySongs
                songs={songs}
                toggleFavorite={toggleFavorite}
                deleteSong={deleteSong}
              />
            }
          ></Route>
          <Route
            path="/songdetails/:id"
            element={<SongDetails songs={songs} updateSong={updateSong} />}
          ></Route>
          <Route
            path="/favorites"
            element={
              <Favorites songs={songs} toggleFavorite={toggleFavorite} />
            }
          ></Route>
        </Route>
      </Routes>
    </>
  );
}
export default App;
