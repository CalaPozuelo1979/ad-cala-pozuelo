import { notFound } from "next/navigation";
import SponsorForm from "@/components/admin/SponsorForm";
import { getSponsorByIdAdmin } from "@/lib/supabase/admin-queries";
import { updateSponsor } from "../actions";

export default async function EditarPatrocinadorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sponsor = await getSponsorByIdAdmin(id);

  if (!sponsor) {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-club-navy">Editar patrocinador</h1>
      <div className="mt-6">
        <SponsorForm action={updateSponsor.bind(null, id)} sponsor={sponsor} />
      </div>
    </div>
  );
}
