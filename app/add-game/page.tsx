"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { GameForm } from "@/components/GameForm";
import { useGamesStore } from "@/hooks/useGamesStore";

export default function AddGamePage() {
  const router = useRouter();
  const { addGame } = useGamesStore();

  async function handleSubmit(values: Parameters<typeof addGame>[0]) {
    await addGame(values);
    toast.success("Game added to your library");
    router.push("/library");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-50 md:text-3xl">
          Add a new game
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Fill in the details below to add a game to your library.
        </p>
      </div>
      <GameForm onSubmit={handleSubmit} submitLabel="Add game" />
    </div>
  );
}
