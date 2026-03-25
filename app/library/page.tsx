"use client";

import { useMemo, useState } from "react";
import { useGamesStore } from "@/hooks/useGamesStore";
import type { GameStatus } from "@/types/game";
import { GameList } from "@/components/GameList";

const statusFilters: (GameStatus | "All")[] = [
  "All",
  "Playing",
  "Completed",
  "Wishlist",
];

export default function LibraryPage() {
  const { games, loading } = useGamesStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<GameStatus | "All">("All");

  const filtered = useMemo(
    () =>
      games.filter((game) => {
        const matchesQuery = game.title
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus = status === "All" || game.status === status;
        return matchesQuery && matchesStatus;
      }),
    [games, query, status],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-50 md:text-3xl">
          Library
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Browse and manage your full collection.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 md:flex-row md:items-center md:justify-between">
        <input
          placeholder="Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-50 outline-none ring-purple-500/60 transition focus:ring md:max-w-xs"
        />
        <div className="flex flex-wrap gap-2 text-xs md:text-sm">
          {statusFilters.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value as GameStatus | "All")}
              className={`rounded-none border px-3 py-1 transition-colors ${
                status === value
                  ? "border-purple-400 bg-zinc-900 text-zinc-50"
                  : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl bg-zinc-900/70"
            />
          ))}
        </div>
      ) : (
        <GameList
          games={filtered}
          emptyMessage={
            query || status !== "All"
              ? "No games match your current filters."
              : "Your library is empty. Add some games to get started."
          }
        />
      )}
    </div>
  );
}
