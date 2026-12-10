export type Song = {
  id: string;
  songName: string;
  songArtist: string;
  songKey?: string;
  chordProgression: string | number;
  isFavorite?: boolean;
};
