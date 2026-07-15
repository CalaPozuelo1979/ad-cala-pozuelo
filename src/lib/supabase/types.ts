export type Profile = {
  id: string;
  full_name: string | null;
  created_at: string;
};

export type News = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  title_en: string | null;
  excerpt_en: string | null;
  content_en: string | null;
  cover_image_url: string | null;
  category: string | null;
  published: boolean;
  published_at: string | null;
  author_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Player = {
  id: string;
  full_name: string;
  squad_number: number | null;
  position: "Portero" | "Defensa" | "Centrocampista" | "Delantero" | null;
  photo_url: string | null;
  bio: string | null;
  active: boolean;
  created_at: string;
};

export type MatchStatus = "programado" | "jugado" | "aplazado";
export type HomeAway = "local" | "visitante";

export type Match = {
  id: string;
  opponent: string;
  competition: string | null;
  match_date: string;
  location: string | null;
  home_away: HomeAway | null;
  status: MatchStatus;
  our_score: number | null;
  opponent_score: number | null;
  created_at: string;
};

export type Standing = {
  id: string;
  season: string;
  team_name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goals_for: number;
  goals_against: number;
  points: number;
  position: number | null;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  album_date: string | null;
  cover_image_url: string | null;
  created_at: string;
};

export type GalleryImage = {
  id: string;
  album_id: string;
  image_url: string;
  caption: string | null;
};

export type SponsorTier = "oro" | "plata" | "bronce" | null;

export type Sponsor = {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  tier: SponsorTier;
  active: boolean;
};

export type ClubInfo = {
  id: number;
  address: string | null;
  phone: string | null;
  email: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  x_url: string | null;
};
