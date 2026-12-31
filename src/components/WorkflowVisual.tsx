import { ArrowDown, ArrowRight } from "lucide-react";

export type WorkflowVisualData = {
  title: string;
  caption: string;
  steps: {
    label: string;
    heading: string;
    rows: { name: string; note: string; status?: string; tone?: "ok" | "wait" | "alert" }[];
  }[];
};

const TONES = {
  ok: "bg-emerald-500/15 text-emerald-300",
  wait: "bg-primary/15 text-primary",
  alert: "bg-red-500/15 text-red-300",
};

/** Drawn from data, so text stays sharp and readable on phones. */
export default function WorkflowVisual({ visual }: { visual: WorkflowVisualData }) {
  const cols = visual.steps.length === 2 ? "lg:grid-cols-2" : visual.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <figure className="rounded-2xl border border-white/10 bg-black/40 p-4 sm:p-6">
      <p className="mb-5 font-display text-lg font-bold text-foreground">{visual.title}</p>
      <ol className={`grid gap-8 lg:gap-6 ${cols}`}>
        {visual.steps.map((step, i) => (
          <li key={step.heading} className="relative flex min-w-0 flex-col rounded-xl border border-white/10 bg-white/[0.04]">
            <div className="border-b border-white/10 px-4 py-3">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{step.label}</p>
              <p className="mt-1 text-sm font-semibold text-foreground">{step.heading}</p>
            </div>
            <ul className="divide-y divide-white/10">
              {step.rows.map((row) => (
                <li key={row.name + row.note} className="px-4 py-3">
                  <p className="text-sm font-semibold text-foreground">{row.name}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{row.note}</p>
                  {row.status ? (
                    <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${TONES[row.tone ?? "wait"]}`}>
                      {row.status}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
            {i < visual.steps.length - 1 ? (
              <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-primary lg:-right-6 lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0" aria-hidden>
                <ArrowDown className="h-6 w-6 lg:hidden" />
                <ArrowRight className="hidden h-6 w-6 lg:block" />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm leading-relaxed text-muted-foreground">{visual.caption}</figcaption>
    </figure>
  );
}
