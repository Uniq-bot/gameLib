"use client";

import { useState } from "react";
import type { Game, GameStatus } from "@/types/game";

const statuses: GameStatus[] = ["Playing", "Completed", "Wishlist"];

interface Props {
  initial?: Partial<Game>;
  onSubmit: (values: Omit<Game, "id" | "createdAt">) => Promise<void>;
  submitLabel?: string;
}

interface FormState {
  title: string;
  genre: string;
  platform: string;
  status: GameStatus;
  rating: string;
}

export function GameForm({ initial, onSubmit, submitLabel = "Save" }: Props) {
  const [values, setValues] = useState<FormState>({
    title: initial?.title ?? "",
    genre: initial?.genre ?? "",
    platform: initial?.platform ?? "",
    status: initial?.status ?? "Playing",
    rating:
      typeof initial?.rating === "number" ? String(initial.rating) : "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    field: keyof FormState,
    value: string | GameStatus,
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!values.title.trim()) nextErrors.title = "Title is required";
    if (!values.genre.trim()) nextErrors.genre = "Genre is required";
    if (!values.platform.trim()) nextErrors.platform = "Platform is required";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload: Omit<Game, "id" | "createdAt"> = {
        title: values.title.trim(),
        genre: values.genre.trim(),
        platform: values.platform.trim(),
        status: values.status,
        rating: values.rating ? Number(values.rating) : undefined,
      };
      await onSubmit(payload);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-none border border-zinc-700 bg-zinc-950 p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Title
          </label>
          <input
            value={values.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="w-full rounded-none border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-50 outline-none focus:border-purple-500"
            placeholder="Game title"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-400">{errors.title}</p>
          )}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Genre
          </label>
          <input
            value={values.genre}
            onChange={(e) => handleChange("genre", e.target.value)}
            className="w-full rounded-none border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-50 outline-none focus:border-purple-500"
            placeholder="Action RPG, Roguelike..."
          />
          {errors.genre && (
            <p className="mt-1 text-xs text-red-400">{errors.genre}</p>
          )}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Platform
          </label>
          <input
            value={values.platform}
            onChange={(e) => handleChange("platform", e.target.value)}
            className="w-full rounded-none border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-50 outline-none focus:border-purple-500"
            placeholder="PC, PS5, Switch..."
          />
          {errors.platform && (
            <p className="mt-1 text-xs text-red-400">{errors.platform}</p>
          )}
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Status
          </label>
          <select
            value={values.status}
            onChange={(e) => handleChange("status", e.target.value as GameStatus)}
            className="w-full rounded-none border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-50 outline-none focus:border-purple-500"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-zinc-400">
            Rating (optional)
          </label>
          <input
            type="number"
            min={0}
            max={10}
            value={values.rating}
            onChange={(e) => handleChange("rating", e.target.value)}
            className="w-full rounded-none border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-50 outline-none focus:border-purple-500"
            placeholder="0 - 10"
          />
        </div>
      </div>
      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center rounded-none bg-purple-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
