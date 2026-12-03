import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ChevronDown, ClipboardList, Inbox, LogOut, Mail, ShieldAlert } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";
import { cn } from "@/lib/utils";
import {
  REQUEST_STATUSES,
  listAdvisorRequests,
  updateRequestStatus,
  type RequestStatus,
  type TeamRequest,
} from "@/lib/team.functions";

const requestsQuery = queryOptions({
  queryKey: ["advisor-requests"],
  queryFn: () => listAdvisorRequests(),
});

export const Route = createFileRoute("/_authenticated/team")({
  head: () => ({
    meta: [
      { title: "Advisor requests — EcoCloud Tech team" },
      { name: "description", content: "Private list of AI Cloud Advisor requests from prospective clients." },
      { property: "og:title", content: "Advisor requests — EcoCloud Tech team" },
      { property: "og:description", content: "Private team area for following up on advisor requests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(requestsQuery),
  component: TeamPage,
});

const STATUS_STYLE: Record<RequestStatus, string> = {
  new: "bg-brand text-primary-foreground",
  contacted: "bg-aws-orange/20 text-heading",
  closed: "bg-secondary text-muted-foreground",
};

function TeamPage() {
  const { data } = useSuspenseQuery(requestsQuery);
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<RequestStatus | "all">("all");

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const requests = data.isAdmin ? data.requests : [];
  const shown = filter === "all" ? requests : requests.filter((r) => r.status === filter);
  const counts = Object.fromEntries(REQUEST_STATUSES.map((s) => [s, requests.filter((r) => r.status === s).length]));

  return (
    <div className="min-h-screen bg-secondary">
      <header className="border-b border-border bg-background">
        <div className="container-site flex h-20 items-center justify-between gap-4">
          <Logo />
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-muted-foreground sm:inline">{user.email}</span>
            <Button variant="outline" onClick={signOut}>
              <LogOut /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="container-site py-10">
        {!data.isAdmin ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-card">
            <ShieldAlert className="mx-auto h-10 w-10 text-aws-orange" />
            <h1 className="mt-4 text-2xl font-extrabold">No access yet</h1>
            <p className="mt-2 text-muted-foreground">
              This account isn't on the EcoCloud Tech team list. If you're on the team, sign in with your team email.
            </p>
            <Button variant="brand" className="mt-6" asChild>
              <Link to="/">Back to website</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="heading-underline text-3xl font-extrabold">Advisor requests</h1>
                <p className="mt-4 text-muted-foreground">Prospective clients who generated an AWS plan on the website.</p>
              </div>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
                {(["all", ...REQUEST_STATUSES] as const).map((s) => (
                  <button
                    key={s}
                    role="tab"
                    aria-selected={filter === s}
                    onClick={() => setFilter(s)}
                    className={cn(
                      "rounded-full border px-4 py-1.5 text-sm font-medium capitalize transition-colors",
                      filter === s ? "border-navy bg-navy text-on-dark" : "border-border bg-card text-foreground hover:border-brand",
                    )}
                  >
                    {s} <span className="opacity-70">({s === "all" ? requests.length : counts[s]})</span>
                  </button>
                ))}
              </div>
            </div>

            {shown.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
                <Inbox className="mx-auto h-10 w-10 text-muted-foreground" />
                <p className="mt-3 font-semibold text-heading">No requests here yet</p>
                <p className="mt-1 text-sm text-muted-foreground">New requests appear as soon as a visitor generates a plan.</p>
              </div>
            ) : (
              <ul className="mt-8 space-y-4">
                {shown.map((r) => (
                  <RequestCard key={r.id} request={r} />
                ))}
              </ul>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function RequestCard({ request: r }: { request: TeamRequest }) {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const update = useServerFn(updateRequestStatus);
  const mutation = useMutation({
    mutationFn: (status: RequestStatus) => update({ data: { id: r.id, status } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: requestsQuery.queryKey }),
  });
  const date = new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

  return (
    <li className="rounded-2xl border border-border bg-card shadow-card">
      <div className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold">{r.name}</h2>
            {r.company && <span className="text-muted-foreground">· {r.company}</span>}
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold capitalize", STATUS_STYLE[r.status])}>{r.status}</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {r.industry} · {r.companySize} employees · {r.hosting} · {date}
          </p>
          <a href={`mailto:${r.email}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-brand-deep hover:underline">
            <Mail className="h-4 w-4" /> {r.email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor={`status-${r.id}`}>Status</label>
          <select
            id={`status-${r.id}`}
            value={r.status}
            disabled={mutation.isPending}
            onChange={(e) => mutation.mutate(e.target.value as RequestStatus)}
            className="h-9 rounded-lg border border-input bg-card px-3 text-sm capitalize"
          >
            {REQUEST_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <Button variant="outline-brand" size="sm" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            {open ? "Hide" : "View"} details <ChevronDown className={cn("transition-transform", open && "rotate-180")} />
          </Button>
        </div>
      </div>
      {mutation.isError && <p className="px-6 pb-4 text-sm text-destructive">Couldn't update the status. Please try again.</p>}

      {open && (
        <div className="grid gap-6 border-t border-border p-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Detail label="Business goals" value={r.goals} />
            <Detail label="Current setup" value={r.currentSetup} />
            <Detail label="Priorities" value={r.priorities.length ? r.priorities.join(", ") : "None selected"} />
          </div>
          {r.plan ? (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">AI summary</p>
                <p className="mt-1 text-sm">{r.plan.summary}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recommended services</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {r.plan.recommendations.map((rec) => (
                    <li key={rec.service} className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-deep">
                      {rec.service} · {rec.impact}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <ClipboardList className="h-3.5 w-3.5" /> Checklist sent to client
                </p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
                  {r.plan.checklist.map((c) => (
                    <li key={c.item}>{c.item}</li>
                  ))}
                </ol>
              </div>
              <Detail label="Timeline" value={r.plan.timeline} />
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">The saved plan couldn't be read.</p>
          )}
        </div>
      )}
    </li>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 whitespace-pre-line text-sm">{value}</p>
    </div>
  );
}
