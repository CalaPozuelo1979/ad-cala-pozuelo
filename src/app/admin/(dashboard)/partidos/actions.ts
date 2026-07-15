"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function matchPayload(formData: FormData) {
  const ourScore = String(formData.get("our_score") ?? "").trim();
  const opponentScore = String(formData.get("opponent_score") ?? "").trim();

  return {
    opponent: String(formData.get("opponent") ?? "").trim(),
    competition: String(formData.get("competition") ?? "").trim() || null,
    match_date: String(formData.get("match_date") ?? ""),
    location: String(formData.get("location") ?? "").trim() || null,
    home_away: String(formData.get("home_away") ?? "") || null,
    status: String(formData.get("status") ?? "programado"),
    our_score: ourScore ? Number(ourScore) : null,
    opponent_score: opponentScore ? Number(opponentScore) : null,
  };
}

export async function createMatch(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("matches").insert(matchPayload(formData));

  revalidatePath("/admin/partidos");
  revalidatePath("/[locale]/calendario", "page");
  revalidatePath("/[locale]/resultados", "page");
  revalidatePath("/[locale]", "page");
  redirect("/admin/partidos");
}

export async function updateMatch(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("matches").update(matchPayload(formData)).eq("id", id);

  revalidatePath("/admin/partidos");
  revalidatePath("/[locale]/calendario", "page");
  revalidatePath("/[locale]/resultados", "page");
  revalidatePath("/[locale]", "page");
  redirect("/admin/partidos");
}

export async function deleteMatch(id: string) {
  "use server";
  const supabase = await createClient();
  await supabase.from("matches").delete().eq("id", id);
  revalidatePath("/admin/partidos");
  revalidatePath("/[locale]/calendario", "page");
  revalidatePath("/[locale]/resultados", "page");
  revalidatePath("/[locale]", "page");
}
