"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function playerPayload(formData: FormData) {
  const squadNumber = String(formData.get("squad_number") ?? "").trim();

  return {
    full_name: String(formData.get("full_name") ?? "").trim(),
    squad_number: squadNumber ? Number(squadNumber) : null,
    position: String(formData.get("position") ?? "").trim() || null,
    photo_url: String(formData.get("photo_url") ?? "").trim() || null,
    bio: String(formData.get("bio") ?? "").trim() || null,
    active: formData.get("active") === "on",
  };
}

export async function createPlayer(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("players").insert(playerPayload(formData));

  revalidatePath("/admin/jugadores");
  revalidatePath("/[locale]/plantilla", "page");
  redirect("/admin/jugadores");
}

export async function updatePlayer(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("players").update(playerPayload(formData)).eq("id", id);

  revalidatePath("/admin/jugadores");
  revalidatePath("/[locale]/plantilla", "page");
  redirect("/admin/jugadores");
}

export async function deletePlayer(id: string) {
  "use server";
  const supabase = await createClient();
  await supabase.from("players").delete().eq("id", id);
  revalidatePath("/admin/jugadores");
  revalidatePath("/[locale]/plantilla", "page");
}
