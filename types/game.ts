export type GameStatus = "Playing" | "Completed" | "Wishlist";

export interface Game {
  id: string;
  title: string;
  genre: string;
  platform: string;
  status: GameStatus;
  rating?: number;
  createdAt: string; // ISO string
}
