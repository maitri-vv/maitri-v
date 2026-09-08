import { motion } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { ExternalLink } from "lucide-react";

export function Experience() {
  if (!site.experience.length) return null;

  return (
    <div id="experience">
      <SectionHeader title="Experience" />
      <Shell className="px-6 py-6 sm:px-8">
        <div className="relative">
          {/* Continuous timeline line */}
          <div className="absolute left-[5px] top-2 bottom-2 w-px bg-[var(--line)]" />

          {site.experience.map((job, i) => (
            <motion.div
              key={`${job.company}-${i}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className={`relative pl-8 ${i > 0 ? "mt-8" : ""}`}
            >
              {/* Timeline dot */}
              <span className="absolute left-0 top-1.5 size-2.5 rounded-full bg-pink-500 ring-4 ring-[var(--bg)] z-10" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15.5px] font-semibold text-[var(--fg)] flex items-center gap-2">
                  {job.role} <span className="text-[var(--soft)]">·</span>{" "}
                  <span className="text-[var(--muted)]">{job.company}</span>
                  {job.url && <ExternalLink size={14} className="text-[var(--soft)]" />}
                </h3>
                <span className="font-mono text-[11px] text-[var(--soft)]">{job.period}</span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--muted)]">{job.blurb}</p>

              {/* Impact Metric Matrix — unique per role */}
              {job.stats && job.stats.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 rounded-lg border border-[var(--line)] bg-[var(--chip)]/60 p-3 text-center divide-x divide-[var(--line)]">
                  {job.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-bold text-[15px] text-[var(--fg)]">{stat.value}</p>
                      <p className="font-mono text-[9px] uppercase text-[var(--soft)] mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Shell>
    </div>
  );
}