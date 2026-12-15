import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SongForm from "../components/SongForm";
import type { Song } from "../types/Song";

interface Props {
  addSong: (newSong: Song) => void;
}

function AddSong({addSong}: Props) {
  const navigate = useNavigate();
  return (
    <div className="add-song">
      <div className="add-song-header">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/mysongs")}
        >
          <ArrowLeft size={24} />
        </button>
        <h1>Add/Edit a song</h1>
      </div>
      <SongForm addSong={addSong} />
    </div>
  );
}

export default AddSong;
