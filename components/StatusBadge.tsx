"use client";

import type { GameStatus } from "@/types/game";

const statusStyles: Record<GameStatus, string> = {
  Playing:
    "bg-emerald-900 text-emerald-200 border border-emerald-500",
  Completed:
    "bg-sky-900 text-sky-200 border border-sky-500",
  Wishlist:
    "bg-fuchsia-900 text-fuchsia-200 border border-fuchsia-500",
};

export function StatusBadge({ status }: { status: GameStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
