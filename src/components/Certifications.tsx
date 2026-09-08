import { Icon } from "@iconify/react";
import { Award, ExternalLink } from "lucide-react";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";

export function Certifications() {
  if (!site.certifications.length) return null;

  return (
    <div id="certifications">
      <SectionHeader
        title="Certifications"
        aside={
          <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
            ( verified credentials )
          </span>
        }
      />
      <Shell className="px-6 py-8 sm:px-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {site.certifications.map((cert) => {
            const cardClass =
              "group flex items-start gap-3.5 rounded-xl border border-[var(--line)] bg-[var(--card)] p-4 transition-colors duration-200 hover:bg-[var(--hover)]";

            const content = (
              <>
                <div className="flex shrink-0 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--chip)] p-2.5">
                  {cert.icon ? (
                    <Icon icon={cert.icon} width={20} height={20} className="text-[var(--fg)]" />
                  ) : (
                    <Award size={20} className="text-[var(--fg)]" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold leading-snug text-[var(--fg)]">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--muted)]">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>

                {cert.url && (
                  <ExternalLink
                    size={14}
                    className="mt-1 shrink-0 self-start text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                )}
              </>
            );

            return cert.url ? (
              <a
                key={cert.title}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {content}
              </a>
            ) : (
              <div key={cert.title} className={cardClass}>
                {content}
              </div>
            );
          })}
        </div>
      </Shell>
    </div>
  );
}