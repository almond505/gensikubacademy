import {
  InstagramLogo,
  LinkSimple,
  Phone,
} from "@phosphor-icons/react";
import { SITE_LINKS, assetUrl, getB2CLink } from "../config/siteConfig";
import { KineticButton } from "./ui/KineticButton";
import { SpotlightCard } from "./ui/SpotlightCard";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Closing Action Band */}
        <div className="mb-16">
          <SpotlightCard highlight innerClassName="p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink">
              พร้อมทำคลิป AI ให้ธุรกิจใน{" "}
              <span className="whitespace-nowrap text-[#F5C531]">60 นาที</span> นี้?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed">
              เริ่มเรียนออนไลน์ 100% ได้ทันทีในราคา Early Bird หรือเหมาครบชุดพร้อมคลัง Prompt ภาษาไทย
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <KineticButton
                variant="primary"
                size="md"
                href={getB2CLink("GUIDE1")}
                target="_blank"
                rel="noopener noreferrer"
              >
                สมัคร Guide #1 · ฿790
              </KineticButton>
              <KineticButton
                variant="secondary"
                size="md"
                href={getB2CLink("BUNDLE")}
                target="_blank"
                rel="noopener noreferrer"
              >
                จอง Bundle · ฿2,490
              </KineticButton>
            </div>
          </SpotlightCard>
        </div>

        {/* Brand & Links */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <img
              src={assetUrl("assets/gensi-logo.png")}
              alt="GENSI kub ACADEMY"
              className="h-9 w-auto object-contain"
            />
            <p className="mt-3 text-sm text-muted max-w-sm leading-relaxed">
              Gensi.verse Ecosystem: Gensi.kub, Gen.academic และ Gen.corp
              สำหรับเจ้าของธุรกิจ ครีเอเตอร์ และทีมการตลาดยุค AI
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10 text-sm">
            <div className="flex flex-wrap items-center gap-5 text-muted">
              <a href="#courses" className="hover:text-ink transition-colors">
                Gen.academic
              </a>
              <a href="#gencorp" className="hover:text-ink transition-colors">
                Gen.corp
              </a>
              <a
                href={SITE_LINKS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink transition-colors"
              >
                Gensi.kub
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SITE_LINKS.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink hover:text-gold transition-colors"
              >
                <LinkSimple className="w-4 h-4 text-gold" />
                <span>Linktree</span>
              </a>

              <a
                href={SITE_LINKS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink hover:text-gold transition-colors"
              >
                <InstagramLogo className="w-4 h-4 text-gold" />
                <span>{SITE_LINKS.instagramHandle}</span>
              </a>

              <a
                href={SITE_LINKS.phoneHref}
                className="inline-flex items-center gap-1.5 text-ink hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>{SITE_LINKS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-muted">
          <span>© {new Date().getFullYear()} Gensi.verse. All rights reserved.</span>
          <span>100% Online Self-Paced Guides · Thailand</span>
        </div>
      </div>
    </footer>
  );
}
