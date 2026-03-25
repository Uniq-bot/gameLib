"use client";

interface ModalProps {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function Modal({
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  open,
  onConfirm,
  onCancel,
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/80">
      <div className="w-full max-w-sm rounded-none border border-zinc-700 bg-zinc-950 p-6">
        <h2 className="text-base font-semibold text-zinc-50">{title}</h2>
        {description && (
          <p className="mt-2 text-sm text-zinc-400">{description}</p>
        )}
        <div className="mt-5 flex justify-end gap-3 text-sm">
          <button
            onClick={onCancel}
            className="rounded-none border border-zinc-700 px-4 py-1.5 text-zinc-300 transition-colors hover:bg-zinc-800"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="rounded-none bg-purple-700 px-4 py-1.5 font-medium text-white transition-colors hover:bg-purple-600"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
