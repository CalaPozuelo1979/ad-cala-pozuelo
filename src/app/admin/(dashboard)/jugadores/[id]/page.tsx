import { notFound } from "next/navigation";
import PlayerForm from "@/components/admin/PlayerForm";
import { getPlayerByIdAdmin } from "@/lib/supabase/admin-queries";
import { updatePlayer } from "../actions";

export default async function EditarJugadorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const player = await getPlayerByIdAdmin(id);

  if (!player) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Editar jugador</h1>
      <div className="mt-6">
        <PlayerForm action={updatePlayer.bind(null, id)} player={player} />
      </div>
    </div>
  );
}
