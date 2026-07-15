import MatchForm from "@/components/admin/MatchForm";
import { createMatch } from "../actions";

export default function NuevoPartidoPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Nuevo partido</h1>
      <div className="mt-6">
        <MatchForm action={createMatch} />
      </div>
    </div>
  );
}
