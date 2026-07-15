"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function sponsorPayload(formData: FormData) {
  return {
    name: String(formData.get("name") ?? "").trim(),
    logo_url: String(formData.get("logo_url") ?? "").trim() || null,
    website_url: String(formData.get("website_url") ?? "").trim() || null,
    tier: String(formData.get("tier") ?? "").trim() || null,
    active: formData.get("active") === "on",
  };
}

export async function createSponsor(formData: FormData) {
  const supabase = await createClient();
  await supabase.from("sponsors").insert(sponsorPayload(formData));

  revalidatePath("/admin/patrocinadores");
  revalidatePath("/[locale]/patrocinadores", "page");
  revalidatePath("/[locale]", "page");
  redirect("/admin/patrocinadores");
}

export async function updateSponsor(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("sponsors").update(sponsorPayload(formData)).eq("id", id);

  revalidatePath("/admin/patrocinadores");
  revalidatePath("/[locale]/patrocinadores", "page");
  revalidatePath("/[locale]", "page");
  redirect("/admin/patrocinadores");
}

export async function deleteSponsor(id: string) {
  "use server";
  const supabase = await createClient();
  await supabase.from("sponsors").delete().eq("id", id);
  revalidatePath("/admin/patrocinadores");
  revalidatePath("/[locale]/patrocinadores", "page");
  revalidatePath("/[locale]", "page");
}
