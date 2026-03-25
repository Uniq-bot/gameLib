"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Game } from "@/types/game";
import {
  addGameToStorage,
  deleteGameFromStorage,
  getGamesFromStorage,
  updateGameInStorage,
} from "@/lib/games-storage";

interface GamesContextValue {
  games: Game[];
  loading: boolean;
  addGame: (game: Omit<Game, "id" | "createdAt">) => Promise<Game>;
  updateGame: (
    id: string,
    updates: Partial<Omit<Game, "id" | "createdAt">>,
  ) => Promise<Game | undefined>;
  deleteGame: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const GamesContext = createContext<GamesContextValue | undefined>(undefined);

export function GamesProvider({ children }: { children: React.ReactNode }) {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const initial = getGamesFromStorage();
      setGames(initial);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  async function addGame(game: Omit<Game, "id" | "createdAt">) {
    const created = addGameToStorage(game);
    setGames((prev) => [created, ...prev]);
    return created;
  }

  async function updateGame(
    id: string,
    updates: Partial<Omit<Game, "id" | "createdAt">>,
  ) {
    const updated = updateGameInStorage(id, updates);
    if (!updated) return undefined;
    setGames((prev) => prev.map((g) => (g.id === id ? updated : g)));
    return updated;
  }

  async function deleteGame(id: string) {
    deleteGameFromStorage(id);
    setGames((prev) => prev.filter((g) => g.id !== id));
  }

  async function refresh() {
    const fromStorage = getGamesFromStorage();
    setGames(fromStorage);
  }

  const value = useMemo(
    () => ({ games, loading, addGame, updateGame, deleteGame, refresh }),
    [games, loading],
  );

  return <GamesContext.Provider value={value}>{children}</GamesContext.Provider>;
}

export function useGamesStore() {
  const ctx = useContext(GamesContext);
  if (!ctx) throw new Error("useGamesStore must be used within GamesProvider");
  return ctx;
}
