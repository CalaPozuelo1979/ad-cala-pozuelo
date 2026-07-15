"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function albumPayload(formData: FormData) {
  return {
    title: String(formData.get("title") ?? "").trim(),
    album_date: String(formData.get("album_date") ?? "").trim() || null,
    cover_image_url: String(formData.get("cover_image_url") ?? "").trim() || null,
  };
}

export async function createAlbum(formData: FormData) {
  const supabase = await createClient();
  const { data } = await supabase.from("gallery_albums").insert(albumPayload(formData)).select("id").single();

  revalidatePath("/admin/galeria");
  revalidatePath("/[locale]/galeria", "page");

  if (data) {
    redirect(`/admin/galeria/${data.id}`);
  }
  redirect("/admin/galeria");
}

export async function updateAlbum(id: string, formData: FormData) {
  const supabase = await createClient();
  await supabase.from("gallery_albums").update(albumPayload(formData)).eq("id", id);

  revalidatePath("/admin/galeria");
  revalidatePath("/[locale]/galeria", "page");
  redirect("/admin/galeria");
}

export async function deleteAlbum(id: string) {
  "use server";
  const supabase = await createClient();
  await supabase.from("gallery_albums").delete().eq("id", id);
  revalidatePath("/admin/galeria");
  revalidatePath("/[locale]/galeria", "page");
}

export async function addImage(albumId: string, formData: FormData) {
  const imageUrl = String(formData.get("image_url") ?? "").trim();
  if (!imageUrl) return;

  const supabase = await createClient();
  await supabase.from("gallery_images").insert({
    album_id: albumId,
    image_url: imageUrl,
    caption: String(formData.get("caption") ?? "").trim() || null,
  });

  revalidatePath(`/admin/galeria/${albumId}`);
  revalidatePath("/[locale]/galeria/[albumId]", "page");
}

export async function deleteImage(albumId: string, imageId: string) {
  "use server";
  const supabase = await createClient();
  await supabase.from("gallery_images").delete().eq("id", imageId);
  revalidatePath(`/admin/galeria/${albumId}`);
  revalidatePath("/[locale]/galeria/[albumId]", "page");
}
