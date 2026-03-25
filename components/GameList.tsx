"use client";

import type { Game } from "@/types/game";
import { GameCard } from "@/components/GameCard";

interface Props {
  games: Game[];
  emptyMessage?: string;
}

export function GameList({ games, emptyMessage }: Props) {
  if (!games.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-700/80 bg-zinc-900/60 px-6 py-10 text-center">
        <p className="text-sm font-medium text-zinc-300">
          {emptyMessage ?? "No games yet."}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Add your first title to start tracking your library.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
