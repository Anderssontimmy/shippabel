import { hasEnoughScreenshots } from "@/lib/screenshots";
import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Rocket,
  Scan,
  Loader2,
  Plus,
  CheckCircle2,
  ArrowRight,
  Wrench,
  FileText,
  Image,
  Send,
  PartyPopper,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";
import { type ShipFacts, type DashStepKey, deriveDashboardSteps, progressPercent } from "@/lib/shipFlow";
import type { Project, ScanResult } from "@/lib/types";
import { useDocumentHead } from "@/hooks/useDocumentHead";

interface AppStep {
  key: DashStepKey;
  label: string;
  icon: typeof CheckCircle2;
  done: boolean;
  active: boolean;
  href: string;
  actionLabel: string;
}

interface ProjectExtra {
  hasListing: boolean;
  hasScreenshots: boolean;
  hasBuildConnection: boolean;
  hasBuild: boolean;
  isSubmitted: boolean;
  isInternalTesting?: boolean;
}

// Same facts + rules as the in-app flow (see src/lib/shipFlow.ts).
const dashFacts = (project: Project, extra: ProjectExtra): ShipFacts => {
  const scan = project.scan_result as ScanResult | null;
  return {
    scanned: !!scan,
    criticalIssues: scan?.summary?.critical ?? 0,
    needsConversion: scan?.needs_conversion === true,
    loggedIn: true, // the dashboard is only reachable when signed in
    hasListing: extra.hasListing,
    hasScreenshots: extra.hasScreenshots,
    hasBuildConnection: extra.hasBuildConnection,
    hasBuild: extra.hasBuild,
    isSubmitted: extra.isSubmitted,
    isLive: project.status === "live",
  };
};

const getSteps = (project: Project, extra: ProjectExtra): AppStep[] => {
  const scan = project.scan_result as ScanResult | null;
  const isLive = project.status === "live";
  const critical = scan?.summary?.critical ?? 0;
  const facts = dashFacts(project, extra);
  const isBuilt = extra.isSubmitted || isLive;
  const id = project.id;

  const present: Record<DashStepKey, Pick<AppStep, "label" | "icon" | "href" | "actionLabel">> = {
    check: { label: "Check", icon: Scan, href: `/scan/${id}`, actionLabel: "See results" },
    fix: { label: "Fix", icon: Wrench, href: `/scan/${id}`, actionLabel: critical > 0 ? `Fix ${critical} problems` : scan?.needs_conversion ? "Make it Google Play ready" : "All fixed" },
    listing: { label: "Store page", icon: FileText, href: `/app/${id}/listing`, actionLabel: "Write store page" },
    screenshots: { label: "Screenshots", icon: Image, href: `/app/${id}/screenshots`, actionLabel: "Add screenshots" },
    publish: {
      label: "Publish", icon: Send,
      href: extra.hasBuildConnection ? `/app/${id}/submit` : "/settings",
      actionLabel: extra.hasBuildConnection ? (extra.isInternalTesting ? "View test release" : isBuilt ? "Track review" : "Publish app") : "Connect accounts",
    },
  };

  return deriveDashboardSteps(facts).map((s) => ({
    key: s.key,
    done: s.done,
    active: s.active,
    ...present[s.key],
  }));
};

// "Publish" on the dashboard rolls up connect -> build -> submit. When the user
// reaches it, show the real sub-steps so the build wait + credentials aren't a surprise.
const getPublishSubSteps = (project: Project, extra: ProjectExtra) => {
  const id = project.id;
  const submitted = extra.isSubmitted || project.status === "live";
  const subs = [
    { key: "connect", label: "Connect your store accounts", done: extra.hasBuildConnection, href: "/settings" },
    { key: "build", label: "Build a signed app (about 10-20 min)", done: extra.hasBuild, href: `/app/${id}/submit` },
    { key: "review", label: extra.isInternalTesting ? "Internal test uploaded" : submitted ? "In review by Google" : "Upload to internal testing", done: submitted, href: `/app/${id}/submit` },
  ];
  const firstPending = subs.find((s) => !s.done);
  return subs.map((s) => ({ ...s, active: firstPending ? s.key === firstPending.key : false }));
};

const cleanAppName = (name: string) =>
  name.replace(/-[a-f0-9]{8,}$/i, "").replace(/-/g, " ");

const planLabel = (plan: string) =>
  plan === "unlimited" ? "Unlimited" : "Ship";

export const Dashboard = () => {
  useDocumentHead({ title: "My apps" });
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [extras, setExtras] = useState<Record<string, ProjectExtra>>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);
  const checkoutHandled = useRef(false);

  const loadProjects = useCallback(async () => {
    if (!user) { setLoading(false); return; }
    setLoadError(null);
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      const projs = (data ?? []) as Project[];
      setProjects(projs);

      if (projs.length > 0) {
        const ids = projs.map((p) => p.id);
        // Fetch listings with screenshots info
        const { data: listings } = await supabase
          .from("store_listings")
          .select("project_id, app_name, screenshots").eq("platform", "android")
          .in("project_id", ids);

        // Fetch submissions (latest per project = first match in this desc order)
        const { data: subs } = await supabase
          .from("submissions")
          .select("project_id, build_status, review_status, created_at")
          .in("project_id", ids)
          .order("created_at", { ascending: false });

        // Fetch credentials
        const { data: creds } = await supabase
          .from("user_credentials")
          .select("provider").eq("is_valid", true)
          .eq("user_id", user.id);
        const hasEas = (creds ?? []).some((c) => c.provider === "eas");
        const hasGitHub = (creds ?? []).some((c) => c.provider === "github");

        const extraMap: Record<string, ProjectExtra> = {};
        for (const p of projs) {
          const hasBuildConnection = hasGitHub && (p.scan_result?.project_type === "capacitor" || hasEas);
          const projListings = (listings ?? []).filter((l) => l.project_id === p.id);
          const hasListing = projListings.some((l) => l.app_name && l.app_name.trim() !== "");
          const hasScreenshots = projListings.some((l) => hasEnoughScreenshots(l.screenshots));
          const latestSub = (subs ?? []).find((s) => s.project_id === p.id);
          const hasBuild = latestSub?.build_status === "completed";
          const isSubmitted = !!latestSub && ["waiting_for_review", "in_review", "internal_testing", "approved"].includes(latestSub.review_status);
          extraMap[p.id] = { hasListing, hasScreenshots, hasBuildConnection, hasBuild, isSubmitted, isInternalTesting: latestSub?.review_status === "internal_testing" };
        }
        setExtras(extraMap);
      }
    } catch (err) {
      console.error("Failed to load projects:", err);
      setLoadError("We couldn't load your apps right now.");
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate("/login"); return; }
    loadProjects();
  }, [user, authLoading, navigate, loadProjects]);

  // If the user arrived via the "save my report" magic link but the redirect
  // landed here, claim the anonymous scan and take them back to it.
  useEffect(() => {
    if (!user) return;
    const pending = localStorage.getItem("shippabel-claim-project");
    if (!pending) return;
    localStorage.removeItem("shippabel-claim-project");
    (async () => {
      await supabase
        .from("projects")
        .update({ user_id: user.id })
        .eq("id", pending)
        .is("user_id", null);
      navigate(`/scan/${pending}`);
    })();
  }, [user, navigate]);

  // Handle post-checkout redirect — refresh session so plan metadata is current
  useEffect(() => {
    const checkoutStatus = searchParams.get("checkout");
    if (checkoutStatus !== "success" || checkoutHandled.current) return;
    checkoutHandled.current = true;

    // Clearing the param re-runs this effect, so the refresh below must not be
    // cancelled by cleanup — that is what used to drop the confirmation.
    setSearchParams({}, { replace: true });

    // The Stripe webhook that writes app_metadata.plan may lag behind the
    // redirect — retry a few times until the plan shows up.
    (async () => {
      for (let attempt = 0; attempt < 5; attempt++) {
        const { data } = await supabase.auth.refreshSession();
        const plan = data?.user?.app_metadata?.plan as string | undefined;
        if (plan) {
          setCheckoutPlan(plan);
          setShowCheckoutSuccess(true);
          return;
        }
        await new Promise((r) => setTimeout(r, 2000));
      }
      // Webhook still hasn't landed — show a generic success rather than a wrong plan.
      setCheckoutPlan(null);
      setShowCheckoutSuccess(true);
    })();
  }, [searchParams, setSearchParams]);

  if (authLoading || (loading && user)) {
    return <div className="flex items-center justify-center py-32"><Loader2 className="h-6 w-6 text-surface-500 animate-spin" /></div>;
  }

  const firstName = user?.user_metadata?.full_name?.split(" ")[0]
    ?? user?.user_metadata?.name?.split(" ")[0]
    ?? user?.email?.split("@")[0]
    ?? "there";
  const hasApps = projects.length > 0;
  const currentPlan = user?.app_metadata?.plan as string | undefined;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">

      {/* Checkout success banner */}
      {showCheckoutSuccess && (
        <div className="mb-8 relative rounded-2xl bg-green-50 border border-green-200 px-6 py-5">
          <button
            onClick={() => setShowCheckoutSuccess(false)}
            className="absolute top-4 right-4 text-green-400 hover:text-green-600 cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <PartyPopper className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-green-900 text-base">
                {checkoutPlan
                  ? `Payment confirmed — you're on the ${planLabel(checkoutPlan)} plan!`
                  : "Payment confirmed! Your plan is being activated — it can take a minute."}
              </p>
              <p className="text-sm text-green-700 mt-1">
                You now have access to auto-fix, AI store page writing, screenshot framing, and one-click publishing.
                A receipt has been sent to your email.
              </p>
              <p className="text-sm text-green-700 mt-2">
                Need help getting started?{" "}
                <a href="mailto:hello@shippabel.com" className="underline font-medium">
                  Email us
                </a>{" "}
                — we reply fast.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Welcome */}
      <div className="mb-10 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-surface-900">
            Hi, {firstName}
          </h1>
          <p className="text-surface-500 text-sm mt-1">
            {hasApps
              ? "Here's where your apps are at."
              : "Let's get your first app into the store."}
          </p>
        </div>
        {currentPlan && (
          <span className="shrink-0 rounded-full bg-green-100 border border-green-200 px-3 py-1 text-xs font-semibold text-green-700 mt-1">
            {planLabel(currentPlan)} plan
          </span>
        )}
      </div>

      {/* Load error — don't show a false "No apps yet" when the query failed */}
      {loadError && (
        <Card className="text-center py-10 px-6 mb-6 border-red-200">
          <h2 className="text-lg font-semibold text-surface-900 mb-2">Something went wrong</h2>
          <p className="text-sm text-surface-500 mb-6">{loadError}</p>
          <Button onClick={() => { setLoading(true); loadProjects(); }}>Try again</Button>
        </Card>
      )}

      {/* Empty state */}
      {!hasApps && !loadError && (
        <Card className="text-center py-14 px-6">
          <div className="h-14 w-14 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-5">
            <Rocket className="h-7 w-7 text-primary-600" />
          </div>
          <h2 className="text-lg font-semibold text-surface-900 mb-2">No apps yet</h2>
          <p className="text-sm text-surface-500 mb-8 max-w-sm mx-auto">
            Paste a link to your app and we'll check if it's ready for Google Play. Takes 30 seconds.
          </p>
          <Link to="/scan">
            <Button size="lg" className="gap-2">
              Check my first app
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </Card>
      )}

      {/* Apps */}
      {hasApps && (
        <div className="space-y-4">
          {projects.map((project) => {
            const extra = extras[project.id] ?? { hasListing: false, hasScreenshots: false, hasBuildConnection: false, hasBuild: false, isSubmitted: false };
            const steps = getSteps(project, extra);
            const score = project.scan_result?.score;
            const activeStep = steps.find((s) => s.active);
            const completedCount = steps.filter((s) => s.done).length;
            const progress = progressPercent(dashFacts(project, extra));
            const displayName = cleanAppName(project.name);

            return (
              <Card key={project.id} className="p-0 overflow-hidden">
                {/* Progress bar */}
                <div className="h-1 bg-surface-100">
                  <div
                    className={`h-full transition-all duration-500 ${progress === 100 ? "bg-green-500" : "bg-surface-900"}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="p-5 sm:p-6">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      {score != null && (
                        <div
                          title={`Store-readiness score: ${score} out of 100`}
                          className={`h-12 w-12 rounded-2xl flex flex-col items-center justify-center shrink-0 leading-none ${
                          score >= 80 ? "bg-green-50 text-green-700"
                          : score >= 50 ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-red-700"
                        }`}>
                          <span className="text-base font-bold">{score}</span>
                          <span className="text-xs font-medium mt-0.5">/ 100</span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <h2 className="font-semibold text-surface-900 truncate text-lg capitalize">{displayName}</h2>
                        <p className="text-xs text-surface-500 mt-0.5">
                          {score != null ? `${score}/100 ready · ` : ""}{completedCount} of {steps.length} steps
                        </p>
                      </div>
                    </div>
                    {project.status === "live" && (
                      <span className="flex items-center gap-1.5 rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-medium text-green-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>

                  {/* Steps */}
                  <div className="flex items-center gap-0.5 sm:gap-1 mb-5">
                    {steps.map((step, i) => {
                      const StepIcon = step.icon;
                      return (
                        <div key={step.key} className="flex items-center flex-1">
                          <Link to={step.href} aria-label={`${step.label}${step.done ? " (done)" : step.active ? " (current step)" : ""}`} className="-m-1.5 flex items-center gap-1.5 p-1.5 sm:gap-2 shrink-0">
                            <div className={`h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              step.done ? "bg-green-100 text-green-600"
                              : step.active ? "bg-surface-900 text-white ring-2 ring-surface-900/20"
                              : "bg-surface-100 text-surface-500"
                            }`}>
                              {step.done ? <CheckCircle2 className="h-4 w-4" /> : <StepIcon className="h-3.5 w-3.5" />}
                            </div>
                            <span className={`text-xs font-medium hidden sm:block ${
                              step.done ? "text-green-700" : step.active ? "text-surface-900" : "text-surface-500"
                            }`}>{step.label}</span>
                          </Link>
                          {i < steps.length - 1 && (
                            <div className={`flex-1 h-px mx-1.5 sm:mx-2 ${step.done ? "bg-green-200" : "bg-surface-200"}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Next action — publish expands into its real sub-steps */}
                  {activeStep && project.status !== "live" && activeStep.key === "publish" ? (
                    <div className="rounded-xl bg-surface-50 border border-surface-200 px-4 py-4">
                      <p className="text-xs text-surface-500 mb-3 leading-relaxed">
                        Almost there. Connect your accounts, build your app, and upload it to Google Play's internal testing track. You can then prepare the public release in Play Console.
                      </p>
                      <div className="space-y-1.5">
                        {getPublishSubSteps(project, extra).map((sub) => (
                          <Link
                            key={sub.key}
                            to={sub.href}
                            aria-label={`${sub.label}${sub.done ? " (done)" : sub.active ? " (next)" : ""}`}
                            className={`flex items-center justify-between rounded-lg px-3 py-2.5 transition-all ${
                              sub.active ? "bg-white border border-surface-300 shadow-sm" : "border border-transparent hover:bg-white/60"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 text-sm">
                              {sub.done ? (
                                <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                              ) : (
                                <span className={`h-4 w-4 rounded-full border-2 shrink-0 ${sub.active ? "border-surface-900" : "border-surface-300"}`} />
                              )}
                              <span className={sub.done ? "text-surface-500" : sub.active ? "font-medium text-surface-900" : "text-surface-500"}>
                                {sub.label}
                              </span>
                            </span>
                            {sub.active && <ArrowRight className="h-4 w-4 text-surface-500 shrink-0" />}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : activeStep && project.status !== "live" ? (
                    <Link to={activeStep.href}>
                      <div className="flex items-center justify-between rounded-xl bg-surface-50 border border-surface-200 px-4 py-3.5 hover:bg-white hover:border-surface-300 hover:shadow-sm transition-all group">
                        <span className="text-sm font-medium text-surface-700">{activeStep.actionLabel}</span>
                        <ArrowRight className="h-4 w-4 text-surface-500 group-hover:text-surface-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  ) : null}

                  {project.status === "live" && (
                    <Link to={`/app/${project.id}/status`}>
                      <div className="flex items-center justify-between rounded-xl bg-green-50 border border-green-200 px-4 py-3.5 hover:bg-green-100 transition-colors group">
                        <span className="text-sm font-medium text-green-700">Your app is live! 🎉</span>
                        <ArrowRight className="h-4 w-4 text-green-500 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}

          {/* Add another app */}
          <Link to="/scan">
            <div className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-surface-200 py-5 text-sm font-medium text-surface-500 hover:border-surface-300 hover:text-surface-600 transition-colors cursor-pointer">
              <Plus className="h-4 w-4" />
              Check another app
            </div>
          </Link>
        </div>
      )}
    </div>
  );
};
