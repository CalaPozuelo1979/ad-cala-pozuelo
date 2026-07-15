import { createClient } from "@/lib/supabase/server";
import type {
  ClubInfo,
  GalleryAlbum,
  GalleryImage,
  Match,
  News,
  Player,
  Sponsor,
  Standing,
} from "@/lib/supabase/types";

async function safeQuery<T>(run: () => PromiseLike<{ data: T | null; error: unknown }>, fallback: T): Promise<T> {
  try {
    const { data, error } = await run();
    if (error || !data) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export async function getLatestNews(limit = 3): Promise<News[]> {
  const supabase = await createClient();
  return safeQuery(
    () =>
      supabase
        .from("news")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false })
        .limit(limit),
    [],
  );
}

export async function getAllNews(): Promise<News[]> {
  const supabase = await createClient();
  return safeQuery(
    () =>
      supabase
        .from("news")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false }),
    [],
  );
}

export async function getNewsBySlug(slug: string): Promise<News | null> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("news").select("*").eq("slug", slug).eq("published", true).maybeSingle(),
    null,
  );
}

export async function getRelatedNews(excludeId: string, limit = 3): Promise<News[]> {
  const supabase = await createClient();
  return safeQuery(
    () =>
      supabase
        .from("news")
        .select("*")
        .eq("published", true)
        .neq("id", excludeId)
        .order("published_at", { ascending: false })
        .limit(limit),
    [],
  );
}

export async function getPlayers(): Promise<Player[]> {
  const supabase = await createClient();
  return safeQuery(
    () =>
      supabase
        .from("players")
        .select("*")
        .eq("active", true)
        .order("squad_number", { ascending: true, nullsFirst: false }),
    [],
  );
}

export async function getUpcomingMatches(limit?: number): Promise<Match[]> {
  const supabase = await createClient();
  let query = supabase
    .from("matches")
    .select("*")
    .in("status", ["programado", "aplazado"])
    .order("match_date", { ascending: true });
  if (limit) query = query.limit(limit);
  return safeQuery(() => query, []);
}

export async function getNextMatch(): Promise<Match | null> {
  const matches = await getUpcomingMatches(1);
  return matches[0] ?? null;
}

export async function getPlayedMatches(limit?: number): Promise<Match[]> {
  const supabase = await createClient();
  let query = supabase
    .from("matches")
    .select("*")
    .eq("status", "jugado")
    .order("match_date", { ascending: false });
  if (limit) query = query.limit(limit);
  return safeQuery(() => query, []);
}

export async function getStandings(): Promise<Standing[]> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("standings").select("*").order("position", { ascending: true }),
    [],
  );
}

export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("gallery_albums").select("*").order("album_date", { ascending: false }),
    [],
  );
}

export async function getGalleryAlbum(id: string): Promise<GalleryAlbum | null> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("gallery_albums").select("*").eq("id", id).maybeSingle(),
    null,
  );
}

export async function getGalleryImages(albumId: string): Promise<GalleryImage[]> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("gallery_images").select("*").eq("album_id", albumId),
    [],
  );
}

export async function getSponsors(): Promise<Sponsor[]> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("sponsors").select("*").eq("active", true).order("tier", { ascending: true }),
    [],
  );
}

export async function getClubInfo(): Promise<ClubInfo | null> {
  const supabase = await createClient();
  return safeQuery(
    () => supabase.from("club_info").select("*").eq("id", 1).maybeSingle(),
    null,
  );
}
