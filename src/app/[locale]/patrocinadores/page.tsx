import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import EmptyState from "@/components/EmptyState";
import SponsorGrid from "@/components/SponsorGrid";
import { getSponsors } from "@/lib/supabase/queries";

export default async function PatrocinadoresPage() {
  const [t, sponsors] = await Promise.all([getTranslations("sponsors"), getSponsors()]);

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {sponsors.length === 0 ? (
          <EmptyState message={t("empty")} />
        ) : (
          <SponsorGrid sponsors={sponsors} />
        )}
      </div>
    </div>
  );
}
