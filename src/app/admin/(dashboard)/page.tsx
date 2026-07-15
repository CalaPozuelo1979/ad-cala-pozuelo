import Link from "next/link";
import { getNewsStats, getNextMatchAdmin } from "@/lib/supabase/admin-queries";

function DashboardCard({
  title,
  value,
  href,
  linkLabel,
}: {
  title: string;
  value: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-5">
      <p className="text-sm font-medium text-neutral-500">{title}</p>
      <p className="mt-1 text-2xl font-bold text-club-navy">{value}</p>
      <Link href={href} className="mt-3 inline-block text-sm font-medium text-club-red hover:underline">
        {linkLabel} →
      </Link>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const [newsStats, nextMatch] = await Promise.all([getNewsStats(), getNextMatchAdmin()]);

  const nextMatchLabel = nextMatch
    ? `vs. ${nextMatch.opponent} — ${new Date(nextMatch.match_date).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "long",
      })}`
    : "Sin partidos programados";

  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Dashboard</h1>
      <p className="mt-1 text-sm text-neutral-500">Resumen rápido del contenido de la web.</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <DashboardCard
          title="Noticias"
          value={`${newsStats.published} publicadas, ${newsStats.draft} en borrador`}
          href="/admin/noticias"
          linkLabel="Gestionar noticias"
        />
        <DashboardCard
          title="Próximo partido"
          value={nextMatchLabel}
          href="/admin/partidos"
          linkLabel="Gestionar partidos"
        />
        <div className="rounded-xl border border-dashed border-club-navy/30 bg-club-navy/5 p-5">
          <p className="text-sm font-medium text-neutral-600">Acceso rápido</p>
          <Link
            href="/admin/noticias/nueva"
            className="mt-3 inline-flex min-h-[44px] items-center rounded-md bg-club-navy px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            + Nueva noticia
          </Link>
        </div>
      </div>
    </div>
  );
}
