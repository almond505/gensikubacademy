import { motion } from "motion/react";
import { XCircle, CheckCircle } from "@phosphor-icons/react";
import { COMPARISON_ITEMS } from "../config/siteConfig";
import { SpotlightCard } from "./ui/SpotlightCard";

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 240,
  damping: 26,
};

export function ComparisonSection() {
  return (
    <section id="why" className="bg-[#0A0B0D] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={SPRING_TRANSITION}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ทำไมต้อง <span className="text-[#F5C531]">GENSI kub ACADEMY</span>
          </h2>
          <p className="mt-3 text-base text-[#9CA3AF] sm:text-lg">
            เปรียบเทียบความต่างระหว่างคอร์ส AI ทั่วไปหรืออบรมสดราคาแพง กับคู่มือออนไลน์ 45-60 นาทีที่เน้นใช้ทำเงินได้จริง
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={SPRING_TRANSITION}
            className="rounded-[1.75rem] border border-white/10 bg-[#0E1014] p-7 opacity-80 sm:p-9"
          >
            <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
              <XCircle
                size={28}
                weight="fill"
                className="shrink-0 text-[#9CA3AF]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  คอร์ส AI ทั่วไป / อบรมสด ฿7,790
                </h3>
                <p className="text-sm text-[#9CA3AF]">
                  เน้นทฤษฎีเครื่องมือ ใช้เวลานาน และต้องเดินทาง
                </p>
              </div>
            </div>

            <ul className="mt-6 space-y-5">
              {COMPARISON_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.topic}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ ...SPRING_TRANSITION, delay: idx * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <XCircle
                    size={20}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-[#9CA3AF]/70"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white/80">
                      {item.topic}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#9CA3AF]">
                      {item.others}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...SPRING_TRANSITION, delay: 0.08 }}
          >
            <SpotlightCard highlight innerClassName="p-7 sm:p-9">
              <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
                <CheckCircle
                  size={28}
                  weight="fill"
                  className="shrink-0 text-[#F5C531]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    GENSI kub ACADEMY · ออนไลน์ 100%
                  </h3>
                  <p className="text-sm text-[#F5C531]">
                    45-60 นาที · Business + Sponsor Secrets + AI Execution
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-5">
                {COMPARISON_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.topic}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...SPRING_TRANSITION, delay: 0.08 + idx * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      size={20}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-[#F5C531]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#F5C531]">
                        {item.topic}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-white/90">
                        {item.gensi}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
