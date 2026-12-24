import { Link, useParams } from "react-router-dom";
import songCardImage from "../assets/songCardImage.png.jpeg";
import type { Song } from "../types/Song";
import { useState } from "react";
import SongForm from "../components/SongForm";

interface props {
  songs: Song[];
}

function SongDetails({ songs }: props) {
  const [isEditing, setIsEditing] = useState(false);

  const { id } = useParams();
  const song = songs.find((song) => song.id === id);

  if (!song) {
    return <p>Song not found.</p>;
  }
  return (
    <div className="song-details-container">
      <Link to="/mysongs">←</Link>
      <div className="song-detail">
        <img
          src={songCardImage}
          alt="piano cover"
          className="song-cover-image"
        />
        <div>
          <h1>{song.songName}</h1>
          <p>{song.songArtist}</p>
          <h4>{song.songKey}</h4>
        </div>
      </div>
      <div className="chords-container">
        <h3>Chord Progression</h3>
        <p>Play the chords in this order </p>
        <p>{song.chordProgression}</p>
      </div>

      <button onClick={() => setIsEditing(true)}>Edit</button>
      {isEditing ? (
        <p>Form will go here</p>
      ) : (
        <>
          <div className="song-detail">
            <img
              src={songCardImage}
              alt="piano cover"
              className="song-cover-image"
            />
            <div>
              <h1>{song.songName}</h1>
              <p>{song.songArtist}</p>
              <h4>{song.songKey}</h4>
            </div>
          </div>
          <div className="chords-container">
            <h3>Chord Progression</h3>
            <p>Play the chords in this order </p>
            <p>{song.chordProgression}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default SongDetails;
