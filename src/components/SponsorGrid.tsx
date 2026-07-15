import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Sponsor, SponsorTier } from "@/lib/supabase/types";

const TIER_ORDER: SponsorTier[] = ["oro", "plata", "bronce", null];

function SponsorLogo({ sponsor }: { sponsor: Sponsor }) {
  const content = sponsor.logo_url ? (
    <Image
      src={sponsor.logo_url}
      alt={sponsor.name}
      width={160}
      height={80}
      className="h-16 w-auto object-contain grayscale transition hover:grayscale-0"
    />
  ) : (
    <span className="text-sm font-medium text-neutral-600">{sponsor.name}</span>
  );

  return sponsor.website_url ? (
    <a
      href={sponsor.website_url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-24 items-center justify-center rounded-lg border border-neutral-200 bg-white px-6"
    >
      {content}
    </a>
  ) : (
    <div className="flex h-24 items-center justify-center rounded-lg border border-neutral-200 bg-white px-6">
      {content}
    </div>
  );
}

export default function SponsorGrid({ sponsors }: { sponsors: Sponsor[] }) {
  const t = useTranslations("sponsors.tiers");

  const groups = TIER_ORDER.map((tier) => ({
    tier,
    items: sponsors.filter((s) => s.tier === tier),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="flex flex-col gap-10">
      {groups.map((group) => (
        <div key={group.tier ?? "otros"}>
          {group.tier && (
            <h2 className="mb-4 text-lg font-semibold uppercase tracking-wide text-white">
              {t(group.tier)}
            </h2>
          )}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {group.items.map((sponsor) => (
              <SponsorLogo key={sponsor.id} sponsor={sponsor} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
