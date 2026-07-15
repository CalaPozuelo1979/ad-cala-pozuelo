import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_LINKS } from "@/lib/nav-links";

export default function Footer() {
  const t = useTranslations("nav");
  const tFooter = useTranslations("footer");

  return (
    <footer className="border-t border-black/5 bg-club-navy text-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="flex items-start gap-3">
            <Image
              src="/images/escudo-cala-pozuelo.png"
              alt="Escudo A.D. Cala Pozuelo"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-white">
                A.D. Cala Pozuelo
              </p>
              <p className="mt-1 max-w-xs text-sm text-neutral-400">
                {tFooter("clubDescription")}
              </p>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-1">
              {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-neutral-300 hover:text-white">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white">
              {tFooter("followUs")}
            </p>
            <a
              href="https://www.instagram.com/ad_cala_pozuelo/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-neutral-300 hover:text-white"
            >
              Instagram @ad_cala_pozuelo
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-neutral-500">
          © {new Date().getFullYear()} A.D. Cala Pozuelo. {tFooter("rights")}
        </p>
      </div>
    </footer>
  );
}
