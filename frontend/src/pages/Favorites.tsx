import SongCard from "../components/SongCard";
import type { Song } from "../types/Song";

interface Props {
  songs: Song[];
  toggleFavorite: (id: string) => void;
}

function Favorites({ songs, toggleFavorite }: Props) {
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
      />

      <div className="favorites-songs">
        <SongCard />
      </div>
    </div>
  );
}

export default Favorites;

// The song card belongs here
