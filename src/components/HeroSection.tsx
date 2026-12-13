import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { assetUrl, getB2CLink } from "../config/siteConfig";
import { KineticButton } from "./ui/KineticButton";
import { SpotlightCard } from "./ui/SpotlightCard";

const FLUID_EASE = [0.32, 0.72, 0, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const guide1Link = getB2CLink("GUIDE1");

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-[#0A0B0D] pb-16 pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black_40%,transparent_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[#F5C531]/14 blur-[150px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: FLUID_EASE }}
              className="inline-flex items-center rounded-full border border-[#F5C531]/30 bg-[#F5C531]/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#F5C531]"
            >
              100% ONLINE · จบใน 60 นาที
            </motion.span>

            <h1 className="mt-6 font-display text-[clamp(2rem,3.5vw,3.45rem)] font-extrabold leading-[1.12] tracking-tight text-white">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.06, ease: FLUID_EASE }}
                >
                  ทำคลิปธุรกิจด้วย AI
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.14, ease: FLUID_EASE }}
                >
                  ปั้นยอดขาย{" "}
                  <span className="whitespace-nowrap text-[#F5C531]">
                    ปิดสปอนเซอร์จริง
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: FLUID_EASE }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
            >
              คู่มือออนไลน์ 45-60 นาทีสำหรับคนไม่เก่งเทค ก๊อป Prompt ภาษาไทยไปทำคลิปโฆษณาและดีลแบรนด์ได้ทันที
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: FLUID_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <KineticButton
                size="lg"
                href={guide1Link}
                target="_blank"
                rel="noopener noreferrer"
              >
                สมัคร Guide #1 · ฿790
              </KineticButton>

              <KineticButton
                variant="secondary"
                size="lg"
                icon="arrow-down"
                href="#courses"
              >
                ดูรายละเอียด Guide
              </KineticButton>
            </motion.div>
          </div>

          <motion.div
            style={{ y: stageY, scale: stageScale }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: FLUID_EASE }}
            className="lg:col-span-5"
          >
            <SpotlightCard highlight innerClassName="p-2">
              <img
                src={assetUrl("images/hero-showcase.png")}
                alt="ตัวอย่างผลงานวิดีโอโฆษณาและคอนเทนต์ AI ของ GENSI kub ACADEMY"
                className="aspect-[4/5] w-full rounded-[calc(1.75rem-0.75rem)] object-cover"
              />
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
