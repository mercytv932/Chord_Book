import { useState } from "react";
import type { Song } from "../types/Song";
import { useNavigate } from "react-router-dom";

interface Props {
  addSong?: (newSong: Song) => void;
  existingSong?: Song;
  updateSong?: (updatedSong: Song) => void;
  onFinishingEditing?: () => void;
}

function SongForm({
  addSong,
  existingSong,
  updateSong,
  onFinishingEditing,
}: Props) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    songName: existingSong?.songName ?? "",
    songArtist: existingSong?.songArtist ?? "",
    chordProgression: existingSong?.chordProgression ?? "",
    songKey: existingSong?.songKey ?? "",
  });

  //user's inputs
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  //handle form submission
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (existingSong) {
      const updatedSong: Song = {
        ...existingSong,
        ...formData,
      };
      updateSong?.(updatedSong);
      onFinishingEditing?.();
    } else {
      const newSong: Song = {
        ...formData,
        id: crypto.randomUUID(),
        isFavorite: false,
      };
      addSong?.(newSong);
      navigate("/mysongs");
    }
  }
  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="songname">Song Name</label>
          <input
            type="text"
            placeholder="e.g. What a beautiful name it is"
            id="songname"
            name="songName"
            value={formData.songName}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="artist">Artist</label>
          <input
            type="text"
            placeholder="e.g. johnny Johnson"
            id="artist"
            name="songArtist"
            value={formData.songArtist}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="chord-progression">Chord Progression</label>
          <textarea
            id="chord-progression"
            name="chordProgression"
            placeholder="e.g. 1 - 6 - 4 - 5"
            rows={4}
            value={formData.chordProgression}
            onChange={handleChange}
            required
          />
          <p>Write the chords in the order you play them.</p>
        </div>

        <div className="input-group">
          <label htmlFor="key">Key (optional)</label>
          <input
            type="text"
            placeholder="e.g. G major"
            id="key"
            name="songKey"
            value={formData.songKey}
            onChange={handleChange}
          />
        </div>

        <div className="form-buttons">
          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              if (existingSong) {
                onFinishingEditing?.();
              } else {
                navigate("/mysongs");
              }
            }}
          >
            Cancel
          </button>
          <button type="submit" className="save-button">
            Save Song →
          </button>
        </div>
      </form>
    </div>
  );
}

export default SongForm;
