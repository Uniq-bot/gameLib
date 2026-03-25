"use client";

import { useMemo, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";
import { useGamesStore } from "@/hooks/useGamesStore";
import { StatusBadge } from "@/components/StatusBadge";
import { GameForm } from "@/components/GameForm";
import { Modal } from "@/components/Modal";

export default function GameDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { games, updateGame, deleteGame } = useGamesStore();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [editing, setEditing] = useState(false);

  const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params?.id[0] : "";

  const game = useMemo(() => games.find((g) => g.id === id), [games, id]);

  if (!game) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="text-sm font-medium text-zinc-200">
          Game not found.
        </p>
        <button
          type="button"
          onClick={() => router.push("/library")}
          className="mt-3 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 ring-1 ring-zinc-700 hover:bg-zinc-800"
        >
          Back to library
        </button>
      </div>
    );
  }

  async function handleUpdate(values: Parameters<typeof updateGame>[1]) {
    await updateGame(game.id, values);
    toast.success("Game updated");
    setEditing(false);
  }

  async function handleDelete() {
    await deleteGame(game.id);
    toast.success("Game deleted");
    setConfirmOpen(false);
    router.push("/library");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-purple-500/30 bg-zinc-950/80 p-5 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            Game
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-50 md:text-3xl">
            {game.title}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {game.genre} • {game.platform}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            Added {new Date(game.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <StatusBadge status={game.status} />
          {typeof game.rating === "number" && (
            <div className="flex items-center gap-1 text-sm text-amber-300">
              <span className="text-xs">Rating:</span>
              <span className="text-base font-semibold">{game.rating}/10</span>
            </div>
          )}
          <div className="mt-2 flex gap-2 text-xs">
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="rounded-none border border-zinc-700 bg-zinc-900 px-4 py-2 font-medium text-zinc-200 transition hover:bg-zinc-800"
            >
              {editing ? "Cancel edit" : "Edit"}
            </button>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="rounded-none bg-red-700 px-4 py-2 font-medium text-white transition hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {editing && (
        <div>
          <h2 className="mb-3 text-sm font-semibold text-zinc-100">
            Edit game details
          </h2>
          <GameForm initial={game} onSubmit={handleUpdate} submitLabel="Save changes" />
        </div>
      )}

      <Modal
        open={confirmOpen}
        title="Delete this game?"
        description="This action cannot be undone. The game will be removed from your local library."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
