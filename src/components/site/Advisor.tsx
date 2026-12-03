import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, ClipboardList, Copy, Loader2, RotateCcw, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { generateCloudPlan } from "@/lib/advisor.functions";
import {
  COMPANY_SIZES,
  CURRENT_SETUPS,
  PRIORITIES,
  advisorInputSchema,
  type AdvisorResult,
} from "@/lib/advisor.schema";

type FormState = {
  name: string;
  email: string;
  company: string;
  industry: string;
  companySize: (typeof COMPANY_SIZES)[number];
  hosting: (typeof CURRENT_SETUPS)[number];
  goals: string;
  currentSetup: string;
  priorities: (typeof PRIORITIES)[number][];
};

const INITIAL: FormState = {
  name: "",
  email: "",
  company: "",
  industry: "",
  companySize: "11–50",
  hosting: "On-premises servers",
  goals: "",
  currentSetup: "",
  priorities: [],
};

const selectClass =
  "flex h-11 w-full rounded-lg border border-input bg-card px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const fieldClass = "h-11 rounded-lg bg-card focus-visible:ring-2";

const IMPACT_STYLE: Record<string, string> = {
  High: "bg-brand text-primary-foreground",
  Medium: "bg-brand-light-3 text-brand-deep",
  Low: "bg-secondary text-muted-foreground",
};

export function Advisor() {
  const runPlan = useServerFn(generateCloudPlan);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<AdvisorResult | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));
  const togglePriority = (p: FormState["priorities"][number]) =>
    set("priorities", form.priorities.includes(p) ? form.priorities.filter((x) => x !== p) : [...form.priorities, p]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    const parsed = advisorInputSchema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0]);
        errs[k] ??= issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      const res = await runPlan({ data: parsed.data });
      if (res.ok) {
        setResult(res.result);
        setDone(new Set());
        requestAnimationFrame(() => document.getElementById("advisor-result")?.scrollIntoView({ behavior: "smooth", block: "start" }));
      } else {
        setServerError(res.error);
      }
    } catch {
      setServerError("We couldn't reach the advisor. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function copyChecklist() {
    if (!result) return;
    const text = result.checklist.map((c, i) => `${i + 1}. ${c.item} — ${c.detail}`).join("\n");
    await navigator.clipboard.writeText(`EcoCloud Tech consultation checklist\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section id="advisor" className="container-site scroll-mt-24 pb-20">
      <div className="overflow-hidden rounded-3xl border border-border bg-secondary shadow-card">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative bg-navy p-8 sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
              <Sparkles className="h-3.5 w-3.5" /> AI Cloud Advisor
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-on-dark sm:text-4xl">
              Get your free <span className="text-brand">AWS plan</span> in under a minute
            </h2>
            <p className="mt-4 leading-relaxed text-on-dark-muted">
              Tell us where your business is headed and how you run IT today. Our advisor suggests the AWS services that
              fit, plus a checklist to make your consultation with our experts count.
            </p>
            <ul className="mt-8 space-y-3">
              {["Tailored AWS service recommendations", "Pre-consultation checklist", "30-day quick wins & timeline"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm font-medium text-on-dark">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-xs text-on-dark-muted">
              AI-generated guidance. We save your details and plan so an EcoCloud Tech architect can follow up with you.
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate className="grid gap-5 p-8 sm:grid-cols-2 sm:p-10" aria-label="Cloud advisor">
            <Field label="Your name" error={errors["name"]} htmlFor="adv-name">
              <Input id="adv-name" className={fieldClass} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Ananya Sharma" />
            </Field>
            <Field label="Work email" error={errors["email"]} htmlFor="adv-email">
              <Input id="adv-email" type="email" className={fieldClass} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="ananya@company.com" />
            </Field>
            <Field label="Company (optional)" error={errors["company"]} htmlFor="adv-company">
              <Input id="adv-company" className={fieldClass} value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="RetailNext" />
            </Field>
            <Field label="Industry" error={errors["industry"]} htmlFor="adv-industry">
              <Input id="adv-industry" className={fieldClass} value={form.industry} onChange={(e) => set("industry", e.target.value)} placeholder="e.g. Retail, Fintech, Healthcare" />
            </Field>
            <Field label="Company size" htmlFor="adv-size">
              <select id="adv-size" className={selectClass} value={form.companySize} onChange={(e) => set("companySize", e.target.value as FormState["companySize"])}>
                {COMPANY_SIZES.map((s) => (
                  <option key={s} value={s}>{s} employees</option>
                ))}
              </select>
            </Field>
            <Field label="Where you run today" htmlFor="adv-hosting">
              <select id="adv-hosting" className={selectClass} value={form.hosting} onChange={(e) => set("hosting", e.target.value as FormState["hosting"])}>
                {CURRENT_SETUPS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </Field>
            <Field label="Business goals" error={errors["goals"]} htmlFor="adv-goals" className="sm:col-span-2">
              <Textarea
                id="adv-goals"
                rows={3}
                className="rounded-lg bg-card focus-visible:ring-2"
                value={form.goals}
                onChange={(e) => set("goals", e.target.value)}
                placeholder="e.g. Launch in two new cities next year, handle festive-season traffic spikes and cut IT costs by 20%."
              />
            </Field>
            <Field label="Current cloud / IT setup" error={errors["currentSetup"]} htmlFor="adv-setup" className="sm:col-span-2">
              <Textarea
                id="adv-setup"
                rows={3}
                className="rounded-lg bg-card focus-visible:ring-2"
                value={form.currentSetup}
                onChange={(e) => set("currentSetup", e.target.value)}
                placeholder="e.g. Two on-prem servers running our ERP and a MySQL database, website on shared hosting, manual backups."
              />
            </Field>
            <fieldset className="sm:col-span-2">
              <legend className="text-sm font-semibold text-heading">Top priorities</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {PRIORITIES.map((p) => {
                  const on = form.priorities.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      aria-pressed={on}
                      onClick={() => togglePriority(p)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                        on ? "border-brand bg-brand text-primary-foreground" : "border-border bg-card text-foreground hover:border-brand/60 hover:bg-brand-light",
                      )}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col gap-3 sm:col-span-2">
              {serverError && (
                <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  {serverError}
                </p>
              )}
              <Button type="submit" variant="brand" size="xl" disabled={loading} className="w-full sm:w-auto sm:self-start">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" /> Building your plan…
                  </>
                ) : (
                  <>
                    <Sparkles /> Generate my AWS plan
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>

        {result && (
          <div id="advisor-result" className="scroll-mt-24 border-t border-border bg-card p-8 sm:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-deep">Your tailored plan</p>
                <h3 className="mt-2 text-2xl font-extrabold">Recommended AWS roadmap</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{result.summary}</p>
              </div>
              <Button variant="outline-brand" onClick={() => setResult(null)}>
                <RotateCcw /> Start over
              </Button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {result.recommendations.map((r) => (
                <article key={r.service} className="rounded-2xl border border-border bg-secondary p-5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{r.category}</span>
                    <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-bold", IMPACT_STYLE[r.impact])}>{r.impact} impact</span>
                  </div>
                  <h4 className="mt-2 text-lg font-bold">{r.service}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.why}</p>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <div className="rounded-2xl bg-brand-light p-6">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="flex items-center gap-2 text-lg font-bold">
                    <ClipboardList className="h-5 w-5 text-brand-deep" /> Consultation checklist
                  </h4>
                  <Button variant="ghost" size="sm" onClick={copyChecklist} className="text-brand-deep hover:bg-brand-light-2">
                    {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
                <ul className="mt-4 space-y-2">
                  {result.checklist.map((c, i) => {
                    const checked = done.has(i);
                    return (
                      <li key={c.item}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-card p-3 transition-colors hover:bg-brand-light-2/40">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setDone((prev) => {
                                const next = new Set(prev);
                                if (next.has(i)) next.delete(i);
                                else next.add(i);
                                return next;
                              })
                            }
                            className="mt-1 h-4 w-4 accent-brand"
                          />
                          <span>
                            <span className={cn("block text-sm font-semibold text-heading", checked && "line-through opacity-60")}>{c.item}</span>
                            <span className="block text-sm text-muted-foreground">{c.detail}</span>
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  {done.size} of {result.checklist.length} ready
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-border p-6">
                  <h4 className="flex items-center gap-2 text-lg font-bold">
                    <Zap className="h-5 w-5 text-aws-orange" /> 30-day quick wins
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {result.quickWins.map((q) => (
                      <li key={q} className="flex gap-2 text-sm text-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {q}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
                    <span className="font-semibold text-heading">Estimated timeline: </span>
                    {result.timeline}
                  </p>
                </div>
                <div className="rounded-2xl bg-navy p-6">
                  <h4 className="text-lg font-bold text-on-dark">Review this plan with an expert</h4>
                  <p className="mt-2 text-sm text-on-dark-muted">Bring your checklist to a free 30-minute call with an AWS-certified architect.</p>
                  <Button variant="brand" size="lg" asChild className="mt-4">
                    <a href="#contact">
                      Book my consultation <ArrowRight />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  htmlFor,
  className,
  children,
}: {
  label: string;
  error?: string | undefined;
  htmlFor: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={htmlFor} className="text-sm font-semibold text-heading">
        {label}
      </Label>
      {children}
      {error && <p className="text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}
