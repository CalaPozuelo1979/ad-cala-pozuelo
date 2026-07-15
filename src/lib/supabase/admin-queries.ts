import { createClient } from "@/lib/supabase/server";
import type {
  GalleryAlbum,
  Match,
  News,
  Player,
  Sponsor,
} from "@/lib/supabase/types";

export async function getNewsStats(): Promise<{ published: number; draft: number }> {
  const supabase = await createClient();
  const [{ count: published }, { count: draft }] = await Promise.all([
    supabase.from("news").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.from("news").select("id", { count: "exact", head: true }).eq("published", false),
  ]);
  return { published: published ?? 0, draft: draft ?? 0 };
}

export async function getAllNewsAdmin(): Promise<News[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("news").select("*").order("created_at", { ascending: false });
  return data ?? [];
}

export async function getNewsByIdAdmin(id: string): Promise<News | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("news").select("*").eq("id", id).maybeSingle();
  return data;
}

export async function getAllPlayersAdmin(): Promise<Player[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("players")
    .select("*")
    .order("squad_number", { ascending: true, nullsFirst: false });
  return data ?? [];
}

export async function getPlayerByIdAdmin(id: string): Promise<Player | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("players").select("*").eq("id", id).maybeSingle();
  return data;
}

export async function getAllMatchesAdmin(): Promise<Match[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("matches").select("*").order("match_date", { ascending: false });
  return data ?? [];
}

export async function getMatchByIdAdmin(id: string): Promise<Match | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("matches").select("*").eq("id", id).maybeSingle();
  return data;
}

export async function getNextMatchAdmin(): Promise<Match | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("matches")
    .select("*")
    .in("status", ["programado", "aplazado"])
    .order("match_date", { ascending: true })
    .limit(1)
    .maybeSingle();
  return data;
}

export async function getAllAlbumsAdmin(): Promise<GalleryAlbum[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("gallery_albums")
    .select("*")
    .order("album_date", { ascending: false });
  return data ?? [];
}

export async function getAlbumByIdAdmin(id: string): Promise<GalleryAlbum | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("gallery_albums").select("*").eq("id", id).maybeSingle();
  return data;
}

export async function getAllSponsorsAdmin(): Promise<Sponsor[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("sponsors").select("*").order("tier", { ascending: true });
  return data ?? [];
}

export async function getSponsorByIdAdmin(id: string): Promise<Sponsor | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("sponsors").select("*").eq("id", id).maybeSingle();
  return data;
}
