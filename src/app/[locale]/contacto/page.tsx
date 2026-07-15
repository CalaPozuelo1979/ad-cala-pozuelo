import { getTranslations } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import { getClubInfo } from "@/lib/supabase/queries";

export default async function ContactoPage() {
  const [t, clubInfo] = await Promise.all([getTranslations("contact"), getClubInfo()]);

  const address = clubInfo?.address || t("defaultAddress");
  const phone = clubInfo?.phone;
  const email = clubInfo?.email;
  const instagram = clubInfo?.instagram_url || "https://www.instagram.com/ad_cala_pozuelo/";
  const facebook = clubInfo?.facebook_url;
  const x = clubInfo?.x_url;

  return (
    <div>
      <PageHeader title={t("pageTitle")} subtitle={t("pageSubtitle")} />
      <div className="mx-auto max-w-2xl px-4 pb-16 sm:px-6 lg:px-8">
        <dl className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white">
          <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-4">
            <dt className="w-32 shrink-0 text-sm font-semibold text-club-navy">
              {t("address")}
            </dt>
            <dd className="text-neutral-700">{address}</dd>
          </div>

          {phone && (
            <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-4">
              <dt className="w-32 shrink-0 text-sm font-semibold text-club-navy">
                {t("phone")}
              </dt>
              <dd>
                <a href={`tel:${phone}`} className="text-neutral-700 hover:text-club-red">
                  {phone}
                </a>
              </dd>
            </div>
          )}

          {email && (
            <div className="flex flex-col gap-1 p-5 sm:flex-row sm:items-baseline sm:gap-4">
              <dt className="w-32 shrink-0 text-sm font-semibold text-club-navy">
                {t("email")}
              </dt>
              <dd>
                <a href={`mailto:${email}`} className="text-neutral-700 hover:text-club-red">
                  {email}
                </a>
              </dd>
            </div>
          )}

          <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:gap-4">
            <dt className="w-32 shrink-0 text-sm font-semibold text-club-navy">
              {t("social")}
            </dt>
            <dd className="flex flex-col gap-1 text-neutral-700">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-club-red"
              >
                Instagram
              </a>
              {facebook && (
                <a
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-club-red"
                >
                  Facebook
                </a>
              )}
              {x && (
                <a href={x} target="_blank" rel="noopener noreferrer" className="hover:text-club-red">
                  X (Twitter)
                </a>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
