import { Check, Minus, TrendingUp } from "lucide-react";
import { SITE_CONFIG } from "@/src/config/site";

export function ComparisonSection() {
  const { comparison } = SITE_CONFIG;

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#25D366]">{comparison.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white/95 sm:text-4xl text-balance">
            {comparison.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/65">
            {comparison.subtitle}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mt-10 glass-card overflow-hidden rounded-[24px]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th scope="col" className="px-5 py-4 font-medium text-white/60">
                    Critério
                  </th>
                  <th
                    scope="col"
                    className="bg-[#25D366]/12 px-5 py-4 font-display text-base font-bold text-[#25D366] border-x border-[#25D366]/25"
                  >
                    {comparison.reflexsusHeader}
                  </th>
                  <th scope="col" className="px-5 py-4 font-medium text-white/70">
                    {comparison.traditionalHeader}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row) => (
                  <tr
                    key={row.criterion}
                    className="border-b border-white/[0.07] last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 font-medium text-white/85 whitespace-nowrap"
                    >
                      {row.criterion}
                    </th>
                    <td className="bg-[#25D366]/[0.07] px-5 py-4 font-semibold text-white/95 border-x border-[#25D366]/20">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                        <span>{row.reflexsus}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-white/60">
                      <span className="inline-flex items-start gap-2">
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 text-white/35" aria-hidden="true" />
                        <span>{row.traditional}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ROI Highlight Card */}
        <div className="mt-6 glass-card flex flex-col items-start gap-4 rounded-[24px] border-[#D4AF6A]/30 bg-[#D4AF6A]/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF6A]/15 text-[#D4AF6A]">
              <TrendingUp className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-[#D4AF6A] sm:text-xl">
                {comparison.roiCard.headline}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-white/70">
                {comparison.roiCard.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
