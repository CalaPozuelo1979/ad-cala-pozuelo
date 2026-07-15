"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function newsPayload(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const slugInput = String(formData.get("slug") ?? "").trim();

  return {
    title,
    slug: slugInput ? slugify(slugInput) : slugify(title),
    excerpt: String(formData.get("excerpt") ?? "").trim() || null,
    content: String(formData.get("content") ?? "").trim(),
    title_en: String(formData.get("title_en") ?? "").trim() || null,
    excerpt_en: String(formData.get("excerpt_en") ?? "").trim() || null,
    content_en: String(formData.get("content_en") ?? "").trim() || null,
    cover_image_url: String(formData.get("cover_image_url") ?? "").trim() || null,
    category: String(formData.get("category") ?? "").trim() || null,
    published: formData.get("published") === "on",
    published_at: formData.get("published") === "on" ? new Date().toISOString() : null,
  };
}

export async function createNews(formData: FormData) {
  const supabase = await createClient();
  const payload = newsPayload(formData);

  await supabase.from("news").insert(payload);

  revalidatePath("/admin/noticias");
  revalidatePath("/[locale]/noticias", "page");
  redirect("/admin/noticias");
}

export async function updateNews(id: string, formData: FormData) {
  const supabase = await createClient();
  const payload = newsPayload(formData);

  await supabase.from("news").update(payload).eq("id", id);

  revalidatePath("/admin/noticias");
  revalidatePath("/[locale]/noticias", "page");
  redirect("/admin/noticias");
}

export async function deleteNews(id: string) {
  "use server";
  const supabase = await createClient();
  await supabase.from("news").delete().eq("id", id);
  revalidatePath("/admin/noticias");
  revalidatePath("/[locale]/noticias", "page");
}
