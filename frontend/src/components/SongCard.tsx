import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import songCardImage from "../assets/songCardImage.png.jpeg";

interface Props {
  id: string;
  songName: string;
  songArtist: string;
  songKey?: string;
  chordProgression: string | number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onDelete?: () => void;
}

function SongCard({
  id,
  songName,
  songArtist,
  songKey,
  chordProgression,
  isFavorite,
  onToggleFavorite,
  onDelete,
}: Props) {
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
          <Link to={`/songdetails/${id}`}>
            <h3>{songName}</h3>
          </Link>
          <p>{songArtist}</p>
          <p>{songKey}</p>
        </div>
        <p className="chord-progression">{chordProgression}</p>
      </div>
      <button
        className="favorite-button"
        type="button"
        onClick={onToggleFavorite}
      >
        {" "}
        <Heart
          size={20}
          fill={isFavorite ? "red" : "none"}
          color={isFavorite ? "red" : "#c084fc"}
        />
      </button>

      {onDelete && (
        <button
          type="button"
          onClick={() => {
            if (window.confirm(`Delete ${songName}?`)) {
              onDelete();
            }
          }}
        >
          Delete
        </button>
      )}
    </div>
  );
}
export default SongCard;
