import { Heart } from "lucide-react";
import { useState } from "react";
import songCardImage from "../assets/songCardImage.png.jpeg";

interface Props {
  songName: string;
  songArtist: string;
  songKey?: string;
  chordProgression: string | number;
}

function SongCard({ songName, songArtist, songKey, chordProgression }: Props) {
  const [isFavorite, setIsFavorite] = useState(false);
  return (
    <div className="song-card">
      <img
        src={songCardImage}
        alt=""
        className="
      song-card-image"
      />
      <div className="song-card-content">
        <div className="song-info">
          <h3>{songName}</h3>
          <p>{songArtist}</p>
          <p>{songKey}</p>
        </div>
        <p className="chord-progression">{chordProgression}</p>
      </div>
      <button
        className="favorite-button"
        type="button"
        onClick={() => setIsFavorite(!isFavorite)}
      >
        {" "}
        <Heart
          size={20}
          fill={isFavorite ? "red" : "none"}
          color={isFavorite ? "red" : "#c084fc"}
        />
      </button>
    </div>
  );
}
export default SongCard;
