"use client";

import Link from "next/link";
import type { Game } from "@/types/game";
import { StatusBadge } from "@/components/StatusBadge";

interface Props {
  game: Game;
}

export function GameCard({ game }: Props) {
  const created = new Date(game.createdAt);

  return (
    <Link
      href={`/games/${game.id}`}
      className="group flex flex-col justify-between rounded-none border border-zinc-700 bg-zinc-900 p-4 transition-transform duration-150 hover:-translate-y-0.5 hover:border-purple-400"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="mb-1 line-clamp-1 text-sm font-semibold text-zinc-50 md:text-base">
            {game.title}
          </h3>
          <p className="text-xs text-zinc-400 md:text-sm">
            {game.genre} • {game.platform}
          </p>
        </div>
        <StatusBadge status={game.status} />
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
        <span>
          Added {created.toLocaleDateString(undefined, { month: "short", day: "numeric" })}
        </span>
        {typeof game.rating === "number" && (
          <span className="flex items-center gap-1 text-amber-300">
            <span className="text-[10px]">★</span>
            <span>{game.rating}/10</span>
          </span>
        )}
      </div>
      <span className="mt-2 text-xs font-semibold uppercase tracking-wide text-purple-300 opacity-0 transition-opacity group-hover:opacity-100">
        View details →
      </span>
    </Link>
  );
}
