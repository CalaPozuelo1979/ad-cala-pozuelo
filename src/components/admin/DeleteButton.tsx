"use client";

import { useState, useTransition } from "react";

export default function DeleteButton({
  action,
  confirmMessage = "¿Seguro que quieres eliminar esto? Esta acción no se puede deshacer.",
}: {
  action: () => Promise<void>;
  confirmMessage?: string;
}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (open) {
    return (
      <span className="inline-flex items-center gap-2">
        <span className="text-xs text-neutral-600">{confirmMessage}</span>
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(() => action())}
          className="min-h-[36px] rounded-md bg-club-red px-3 py-1 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
        >
          {isPending ? "Eliminando…" : "Confirmar"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium text-neutral-600 hover:bg-neutral-100"
        >
          Cancelar
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium text-club-red hover:bg-club-red/10"
    >
      Eliminar
    </button>
  );
}
