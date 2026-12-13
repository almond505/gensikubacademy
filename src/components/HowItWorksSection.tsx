import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChatCircleText, Info } from "@phosphor-icons/react";
import { ACCESS_STEPS } from "../config/siteConfig";
import { SpotlightCard } from "./ui/SpotlightCard";

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 55%"],
  });
  const beamScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/10 bg-surface"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-2xl mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            ขั้นตอนการสมัครและเข้าเรียน
          </h2>
          <p className="mt-3 text-base text-muted leading-relaxed">
            สมัครง่ายใน 3 ขั้นตอน รับลิงก์วิดีโอและไฟล์ Prompt ภาษาไทยเข้าเรียนได้ทันที
          </p>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Desktop muted base track */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-white/10 z-0"
          />
          {/* Scroll-scrubbed Solar-Gold progress beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: beamScaleX }}
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-[2px] origin-left bg-gradient-to-r from-[#F5C531]/60 via-[#F5C531] to-[#FFD24D] z-0"
          />

          {ACCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="relative z-10 h-full"
            >
              <SpotlightCard className="h-full" innerClassName="p-6 sm:p-7">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-gold text-obsidian font-display font-bold text-base mb-5 tabular-nums shadow-[0_6px_20px_-4px_rgba(245,197,49,0.45)]">
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Clear self-paced support note in machined bezel */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
          className="mt-8 rounded-2xl border border-white/10 bg-[#111317] p-5 flex items-start gap-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
        >
          <Info weight="fill" className="w-5 h-5 text-gold shrink-0 mt-0.5" />
          <div className="text-sm text-muted leading-relaxed">
            <span className="font-semibold text-ink">รูปแบบการดูแลผู้เรียน: </span>
            คอร์สทั้งหมดเป็น Self-Paced Online Guide ที่ออกแบบให้ดูจบและทำตามได้ด้วยตัวเองทันที
            ไม่มีบริการตอบแชทส่วนตัว 1-on-1 ตลอด 24 ชั่วโมง
            หากพบปัญหาเรื่องลิงก์หรือการเข้าถึงบทเรียนสามารถแจ้งแอดมินผ่าน{" "}
            <span className="inline-flex items-center gap-1 text-ink font-medium">
              <ChatCircleText className="w-4 h-4 text-gold" />
              Admin Inbox
            </span>{" "}
            ได้โดยตรง
          </div>
        </motion.div>
      </div>
    </section>
  );
}
