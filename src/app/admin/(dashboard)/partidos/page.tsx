import Link from "next/link";
import { getAllMatchesAdmin } from "@/lib/supabase/admin-queries";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteMatch } from "./actions";

const STATUS_LABEL: Record<string, string> = {
  programado: "Programado",
  jugado: "Jugado",
  aplazado: "Aplazado",
};

export default async function AdminPartidosPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const allMatches = await getAllMatchesAdmin();
  const matches = q
    ? allMatches.filter((m) => m.opponent.toLowerCase().includes(q.toLowerCase()))
    : allMatches;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-club-navy">Partidos</h1>
        <Link
          href="/admin/partidos/nuevo"
          className="flex min-h-[44px] items-center justify-center rounded-md bg-club-navy px-4 text-sm font-semibold text-white hover:opacity-90"
        >
          + Nuevo
        </Link>
      </div>

      <form method="GET" className="mt-4">
        <input
          type="search"
          name="q"
          defaultValue={q ?? ""}
          placeholder="Buscar por rival…"
          className="min-h-[44px] w-full max-w-sm rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-club-navy focus:outline-none focus:ring-1 focus:ring-club-navy"
        />
      </form>

      <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-xs uppercase tracking-wide text-neutral-500">
              <th className="px-4 py-3 font-semibold">Fecha</th>
              <th className="px-4 py-3 font-semibold">Rival</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Resultado</th>
              <th className="px-4 py-3 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {matches.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-neutral-500">
                  No hay partidos que coincidan.
                </td>
              </tr>
            ) : (
              matches.map((match) => (
                <tr key={match.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
                  <td className="px-4 py-3 text-neutral-600">
                    {new Date(match.match_date).toLocaleString("es-ES", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-4 py-3 font-medium text-club-navy">{match.opponent}</td>
                  <td className="px-4 py-3 text-neutral-600">{STATUS_LABEL[match.status]}</td>
                  <td className="px-4 py-3 text-neutral-600">
                    {match.our_score != null && match.opponent_score != null
                      ? `${match.our_score} – ${match.opponent_score}`
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/partidos/${match.id}`}
                        className="min-h-[36px] rounded-md px-3 py-1 text-xs font-medium text-club-navy hover:bg-club-navy/10"
                      >
                        Editar
                      </Link>
                      <DeleteButton action={deleteMatch.bind(null, match.id)} />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
