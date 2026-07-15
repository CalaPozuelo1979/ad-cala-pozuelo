import PlayerForm from "@/components/admin/PlayerForm";
import { createPlayer } from "../actions";

export default function NuevoJugadorPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Nuevo jugador</h1>
      <div className="mt-6">
        <PlayerForm action={createPlayer} />
      </div>
    </div>
  );
}
