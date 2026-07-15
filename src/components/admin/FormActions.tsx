"use client";

import { useFormStatus } from "react-dom";
import Link from "next/link";

export default function FormActions({ cancelHref }: { cancelHref: string }) {
  const { pending } = useFormStatus();

  return (
    <div className="mt-6 flex items-center gap-3">
      <button
        type="submit"
        disabled={pending}
        className="min-h-[44px] rounded-md bg-club-navy px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50"
      >
        {pending ? "Guardando…" : "Guardar"}
      </button>
      <Link
        href={cancelHref}
        className="flex min-h-[44px] items-center rounded-md px-4 text-sm font-medium text-neutral-600 hover:bg-neutral-100"
      >
        Cancelar
      </Link>
    </div>
  );
}
