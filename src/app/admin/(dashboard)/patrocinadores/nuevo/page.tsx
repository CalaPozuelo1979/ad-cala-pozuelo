import SponsorForm from "@/components/admin/SponsorForm";
import { createSponsor } from "../actions";

export default function NuevoPatrocinadorPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Nuevo patrocinador</h1>
      <div className="mt-6">
        <SponsorForm action={createSponsor} />
      </div>
    </div>
  );
}
