import { motion } from "motion/react";
import {
  Timer,
  CopySimple,
  Sparkle,
  TrendUp,
  PlayCircle,
} from "@phosphor-icons/react";
import { BENTO_OUTCOMES, assetUrl, type BentoOutcome } from "../config/siteConfig";
import { SpotlightCard } from "./ui/SpotlightCard";

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 240,
  damping: 26,
};

function getOutcomeIcon(id: string) {
  switch (id) {
    case "speed":
      return Timer;
    case "templates":
      return CopySimple;
    case "commercial":
      return Sparkle;
    case "monetize":
      return TrendUp;
    case "workflow":
    default:
      return PlayCircle;
  }
}

interface OutcomeCardProps {
  outcome: BentoOutcome;
  className?: string;
  highlight?: boolean;
  goldTint?: boolean;
  delay?: number;
}

function OutcomeCard({
  outcome,
  className = "",
  highlight = false,
  goldTint = false,
  delay = 0,
}: OutcomeCardProps) {
  const Icon = getOutcomeIcon(outcome.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...SPRING_TRANSITION, delay }}
      className={className}
    >
      <SpotlightCard
        highlight={highlight}
        className="h-full"
        innerClassName="flex flex-col justify-between p-6 sm:p-7"
      >
        <div
          style={
            goldTint
              ? {
                  backgroundImage:
                    "radial-gradient(circle at top right, rgba(245, 197, 49, 0.12), transparent 65%)",
                }
              : undefined
          }
          className="flex h-full flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C531]/25 bg-[#F5C531]/10 text-[#F5C531]">
                <Icon size={22} weight="duotone" aria-hidden="true" />
              </div>
              <span className="rounded-full border border-white/10 bg-[#191C22] px-3 py-1 text-xs font-semibold tracking-wider text-[#F5C531]">
                {outcome.tag}
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
              {outcome.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
              {outcome.description}
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <span className="text-xs font-semibold tracking-wide text-white/80 tabular-nums">
              {outcome.metric}
            </span>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export function OutcomeBentoSection() {
  const heroOutcome =
    BENTO_OUTCOMES.find((item) => item.id === "workflow") ?? BENTO_OUTCOMES[0];
  const gridOutcomes = BENTO_OUTCOMES.filter(
    (item) => item.id !== heroOutcome?.id,
  );
  const [topRightOutcome, bottomCol1, bottomCol2, bottomCol3] = gridOutcomes;

  return (
    <section className="bg-[#0A0B0D] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING_TRANSITION}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            สิ่งที่คุณทำได้จริงใน <span className="text-[#F5C531]">60 นาที</span>
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF] sm:text-lg">
            ออกแบบมาเพื่อคนทำธุรกิจและครีเอเตอร์ที่อยากได้ผลลัพธ์ไว ไม่ต้องเสียเวลาลองผิดลองถูก
          </p>
        </motion.div>

        <div className="mt-14 grid grid-flow-dense grid-cols-1 gap-5 md:grid-cols-12">
          {heroOutcome && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={SPRING_TRANSITION}
              className="md:col-span-7"
            >
              <SpotlightCard highlight className="h-full">
                <div className="relative h-full min-h-[320px] overflow-hidden md:min-h-[360px]">
                  <img
                    src={assetUrl("images/bento-workflow.png")}
                    alt={heroOutcome.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/75 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#F5C531]/30 bg-[#0A0B0D]/85 px-3 py-1 text-xs font-semibold tracking-wider text-[#F5C531] backdrop-blur-sm">
                      <PlayCircle size={15} weight="fill" aria-hidden="true" />
                      <span>{heroOutcome.tag}</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {heroOutcome.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                      {heroOutcome.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold tracking-wide text-[#F5C531] tabular-nums">
                      {heroOutcome.metric}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          )}

          {topRightOutcome && (
            <OutcomeCard
              outcome={topRightOutcome}
              className="md:col-span-5"
              highlight
              goldTint
              delay={0.05}
            />
          )}

          {bottomCol1 && (
            <OutcomeCard
              outcome={bottomCol1}
              className="md:col-span-4"
              delay={0.1}
            />
          )}

          {bottomCol2 && (
            <OutcomeCard
              outcome={bottomCol2}
              className="md:col-span-4"
              highlight
              goldTint
              delay={0.15}
            />
          )}

          {bottomCol3 && (
            <OutcomeCard
              outcome={bottomCol3}
              className="md:col-span-4"
              delay={0.2}
            />
          )}
        </div>
      </div>
    </section>
  );
}
