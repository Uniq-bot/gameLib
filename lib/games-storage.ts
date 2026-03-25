import type { Game, GameStatus } from "@/types/game";

const STORAGE_KEY = "gaming-library-tracker:games";

const dummyGames: Game[] = [
  {
    id: "1",
    title: "Elden Ring",
    genre: "Action RPG",
    platform: "PC",
    status: "Playing",
    rating: 9,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Hades",
    genre: "Roguelike",
    platform: "Nintendo Switch",
    status: "Completed",
    rating: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Hollow Knight",
    genre: "Metroidvania",
    platform: "PC",
    status: "Wishlist",
    createdAt: new Date().toISOString(),
  },
];

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function getGamesFromStorage(): Game[] {
  if (!isBrowser()) return [];

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyGames));
    return dummyGames;
  }

  try {
    const parsed = JSON.parse(raw) as Game[];
    if (!Array.isArray(parsed)) return dummyGames;
    return parsed;
  } catch {
    return dummyGames;
  }
}

export function saveGamesToStorage(games: Game[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(games));
}

export function addGameToStorage(game: Omit<Game, "id" | "createdAt">): Game {
  const games = getGamesFromStorage();
  const newGame: Game = {
    ...game,
    id: (typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
    createdAt: new Date().toISOString(),
  };
  const next = [newGame, ...games];
  saveGamesToStorage(next);
  return newGame;
}

export function updateGameInStorage(
  id: string,
  updates: Partial<Omit<Game, "id" | "createdAt">>,
): Game | undefined {
  const games = getGamesFromStorage();
  const index = games.findIndex((g) => g.id === id);
  if (index === -1) return undefined;
  const updated: Game = { ...games[index], ...updates };
  const next = [...games];
  next[index] = updated;
  saveGamesToStorage(next);
  return updated;
}

export function deleteGameFromStorage(id: string): void {
  const games = getGamesFromStorage();
  const next = games.filter((g) => g.id !== id);
  saveGamesToStorage(next);
}

export function getGameById(id: string): Game | undefined {
  const games = getGamesFromStorage();
  return games.find((g) => g.id === id);
}

export function countByStatus(games: Game[], status: GameStatus): number {
  return games.filter((g) => g.status === status).length;
}
