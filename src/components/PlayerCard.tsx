import Image from "next/image";
import { positionLabel } from "@/lib/positions";
import type { Player } from "@/lib/supabase/types";

export default function PlayerCard({ player, locale }: { player: Player; locale: string }) {
  return (
    <div className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow duration-300 hover:shadow-lg">
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-100">
        {player.photo_url ? (
          <Image
            src={player.photo_url}
            alt={player.full_name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold text-neutral-300">
            {player.squad_number ?? "—"}
          </div>
        )}
        {player.squad_number != null && (
          <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-club-navy text-sm font-bold text-white">
            {player.squad_number}
          </span>
        )}
      </div>
      <div className="p-3">
        <p className="font-semibold text-club-navy">{player.full_name}</p>
        {player.position && (
          <p className="text-sm text-neutral-500">{positionLabel(player.position, locale)}</p>
        )}
      </div>
    </div>
  );
}
