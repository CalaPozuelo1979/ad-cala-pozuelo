import { notFound } from "next/navigation";
import MatchForm from "@/components/admin/MatchForm";
import { getMatchByIdAdmin } from "@/lib/supabase/admin-queries";
import { updateMatch } from "../actions";

export default async function EditarPartidoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatchByIdAdmin(id);

  if (!match) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Editar partido</h1>
      <div className="mt-6">
        <MatchForm action={updateMatch.bind(null, id)} match={match} />
      </div>
    </div>
  );
}
