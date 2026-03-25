"use client";

import { useMemo } from "react";
import { useGamesStore } from "@/hooks/useGamesStore";
import { GameList } from "@/components/GameList";
import { countByStatus } from "@/lib/games-storage";

export default function DashboardPage() {
  const { games, loading } = useGamesStore();

  const stats = useMemo(
    () => ({
      total: games.length,
      playing: countByStatus(games, "Playing"),
      completed: countByStatus(games, "Completed"),
      wishlist: countByStatus(games, "Wishlist"),
    }),
    [games],
  );

  const recentGames = useMemo(
    () =>
      [...games]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 6),
    [games],
  );

  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-orbitron text-2xl font-semibold tracking-wide text-purple-200 md:text-3xl">
          Your Gaming Library
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Track what you are playing, what you have finished, and what is still on your wishlist.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total" value={stats.total} />
        <StatCard label="Playing" value={stats.playing} />
        <StatCard label="Completed" value={stats.completed} />
        <StatCard label="Wishlist" value={stats.wishlist} />
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-100 md:text-base">
            Recently added
          </h2>
          <span className="text-xs text-zinc-500">
            Showing up to 6 latest games
          </span>
        </div>
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-32 animate-pulse rounded-2xl bg-zinc-900/70"
              />
            ))}
          </div>
        ) : (
          <GameList
            games={recentGames}
            emptyMessage="No games yet. Add your first game to see it here."
          />
        )}
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-none border border-zinc-700 bg-zinc-950 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-zinc-50">{value}</p>
    </div>
  );
}
