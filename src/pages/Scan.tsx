import { useState, useCallback, useEffect, useRef } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Github, Upload, ArrowRight, FileArchive, Loader2, AlertCircle, Unlock, CheckCircle2, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useScan } from "@/hooks/useScan";
import { useAuth } from "@/hooks/useAuth";
import { useCredentials } from "@/hooks/useCredentials";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { trackEvent } from "@/lib/analytics";
import { needsGitHubAccess } from "@/lib/scanErrors";
import { parseGitHubLink } from "@/lib/githubLink";
import { codeHelp, type CodeHelp } from "@/lib/codeHelp";
import { sendRejectedLink, shouldCount } from "@/lib/pageViews";
import { PageBand } from "@/components/PageBand";
import { bandTitle } from "@/components/ui/styles";

export const Scan = () => {
  useDocumentHead({
    title: "Free Google Play Readiness Scanner",
    description: "Check if your app is ready for Google Play in 30 seconds. Paste your GitHub link and get a detailed report with issues, fixes, and a readiness score.",
  });
  const { user, githubToken, signInWithGitHub, loading: authLoading } = useAuth();
  const { hasCredential } = useCredentials();
  const hasGitHub = !!githubToken || hasCredential("github");
  const navigate = useNavigate();
  const { scanning, progress, error: scanError, scanFromUrl, scanFromFile } = useScan();
  const [mode, setMode] = useState<"url" | "upload">("url");
  // The landing page and the guides send people here with the link they already pasted (?url=...), and
  // signing in with GitHub sends them back with ?github=connected. Use what they gave instead of asking again.
  const [params, setParams] = useSearchParams();
  const arrival = useRef({ url: params.get("url")?.trim() ?? "", connected: params.get("github") === "connected" });
  const [repoUrl, setRepoUrl] = useState(arrival.current.url);
  const [file, setFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  // Steps for getting the code out, when what was pasted is not it. They stay while the person switches to
  // uploading a file, because some of the steps end there.
  const [help, setHelp] = useState<CodeHelp | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const error = validationError ?? scanError;

  // One click instead of a token: signing in with GitHub gives access to private repositories and
  // brings the person back here with what they pasted. (A token typed into Settings often lacks the right access.)
  const connectGitHub = async () => {
    trackEvent("CTA Clicked", { location: "scan_private_repo", action: "github_oauth" });
    const query = new URLSearchParams();
    if (repoUrl.trim()) query.set("url", repoUrl.trim());
    query.set("github", "connected");
    const back = `/scan?${query.toString()}`;
    const { error: failure } = await signInWithGitHub(`${window.location.origin}/login?next=${encodeURIComponent(back)}`);
    if (failure) setValidationError(failure.message);
  };

  const scanUrl = async (url: string) => {
    setValidationError(null);
    setHelp(null);
    if (!url) {
      setValidationError("Paste the link to your app above first.");
      return;
    }
    const link = parseGitHubLink(url);
    if (!link.ok) {
      // So we can see what people paste instead (only the website's name, never the link) and make that work.
      const counted = shouldCount({ hostname: window.location.hostname, pathname: "/scan", doNotTrack: navigator.doNotTrack === "1", isAdmin: user?.app_metadata?.is_admin === true });
      if (counted) sendRejectedLink(link.site);
      const steps = codeHelp(link.site);
      if (steps) setHelp(steps);
      else setValidationError("That doesn't look like a GitHub link. It should look like github.com/your-name/your-app");
      return;
    }
    const projectId = await scanFromUrl(link.url);
    if (projectId) navigate(`/scan/${projectId}`);
  };

  // Pasted on another page and sent here: scan it now, since pressing "Check now" already asked for that.
  // After signing in with GitHub the person presses the button themselves (the sign-in is still being saved).
  const started = useRef(false);
  useEffect(() => {
    if (authLoading || started.current || !arrival.current.url) return;
    started.current = true;
    setParams({}, { replace: true });
    if (!arrival.current.connected) void scanUrl(arrival.current.url);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, as soon as we know who is signed in
  }, [authLoading]);

  const handleScan = async () => {
    setValidationError(null);
    setHelp(null);

    if (mode === "url") {
      await scanUrl(repoUrl.trim());
    } else {
      if (!file) {
        setValidationError("Choose a file to upload first.");
        return;
      }
      const projectId = await scanFromFile(file);
      if (projectId) navigate(`/scan/${projectId}`);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped && dropped.name.toLowerCase().endsWith(".zip")) {
      setFile(dropped);
      setMode("upload");
      setValidationError(null);
    } else {
      setValidationError("That file type isn't supported. Please use a .zip file.");
    }
  }, []);

  return (
    <>
    <PageBand width="max-w-2xl" className="pb-10 text-center sm:pb-12">
      <h1 className={bandTitle}>Is your app ready for the store?</h1>
      <p className="mt-3 text-lg">
        Let's find out. It takes 30 seconds and it's completely free.
      </p>
    </PageBand>

    <div className="mx-auto max-w-2xl px-6 py-10 sm:py-14">
      {/* Mode switcher */}
      <div className="flex rounded-xl bg-surface-100 border border-surface-200 p-1 mb-8">
        <button
          onClick={() => { setMode("url"); setValidationError(null); }}
          className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all cursor-pointer ${
            mode === "url"
              ? "bg-white text-surface-900 shadow-sm"
              : "text-surface-500 hover:text-surface-700"
          }`}
        >
          <Github className="h-4 w-4" />
          I have a link
        </button>
        <button
          onClick={() => { setMode("upload"); setValidationError(null); }}
          className={`flex-1 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all cursor-pointer ${
            mode === "upload"
              ? "bg-white text-surface-900 shadow-sm"
              : "text-surface-500 hover:text-surface-700"
          }`}
        >
          <Upload className="h-4 w-4" />
          I have a file
        </button>
      </div>

      {arrival.current.connected && (
        <p role="status" className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          You're signed in with GitHub. Press "Check my app for free" to scan your app.
        </p>
      )}

      {/* Input area */}
      <Card className="mb-6">
        {mode === "url" ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="scan-repo-url" className="block text-sm font-medium text-surface-700">
                Paste your GitHub link here
              </label>
              <button
                onClick={() => setShowHelp(!showHelp)}
                className="text-xs text-surface-500 hover:text-surface-600 flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="h-3 w-3" />
                Where do I find this?
              </button>
            </div>

            {showHelp && (
              <div className="rounded-lg bg-surface-50 border border-surface-200 px-4 py-3 mb-3 text-sm text-surface-600 space-y-2">
                <p>Your GitHub link is the web address of your app's code. Here's how to find it:</p>
                <ol className="list-decimal list-inside space-y-1 text-surface-700">
                  <li>Go to <span className="font-medium">github.com</span> and sign in</li>
                  <li>Click on your app's project</li>
                  <li>Copy the link from your browser's address bar</li>
                </ol>
                <p className="text-xs text-surface-500">It looks something like: https://github.com/your-name/my-app</p>
              </div>
            )}

            <input
              id="scan-repo-url"
              type="text"
              inputMode="url"
              value={repoUrl}
              onChange={(e) => { setRepoUrl(e.target.value); setValidationError(null); setHelp(null); }}
              placeholder="https://github.com/your-name/your-app"
              disabled={scanning}
              className="w-full rounded-lg bg-white border border-surface-300 px-4 py-3 text-base text-surface-900 placeholder:text-surface-500 focus:border-primary-600 focus:ring-1 focus:ring-primary-600 transition-colors disabled:opacity-50"
            />
            <p className="mt-2 text-sm text-surface-500">
              The free check only reads your code. Nothing in your repository is changed.
            </p>
            <p className="mt-1 text-sm text-surface-500">
              {hasGitHub ? (
                <span className="flex items-center gap-1"><Unlock className="h-3 w-3 text-green-600" /> Works with all your apps — private and public</span>
              ) : (
                <span>
                  Works with public apps. For a private app,{" "}
                  <button type="button" onClick={connectGitHub} className="font-bold text-primary-700 underline hover:text-primary-800 cursor-pointer">
                    continue with GitHub
                  </button>{" "}
                  so we can read it.
                </span>
              )}
            </p>
          </div>
        ) : (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
              dragOver
                ? "border-surface-400 bg-surface-50"
                : file
                ? "border-green-300 bg-green-50"
                : "border-surface-200 hover:border-surface-300"
            }`}
          >
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <FileArchive className="h-10 w-10 text-green-600" />
                <p className="text-sm font-medium text-surface-900">{file.name}</p>
                <p className="text-xs text-surface-500">
                  {(file.size / 1024 / 1024).toFixed(1)} MB
                </p>
                <button
                  onClick={() => setFile(null)}
                  className="text-xs text-surface-500 hover:text-red-600 mt-1 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Upload className="h-10 w-10 text-surface-500" />
                <div>
                  <p className="text-sm text-surface-600">
                    Drop your app's zip file here
                  </p>
                  <p className="text-xs text-surface-500 mt-1">
                    or{" "}
                    <label className="text-surface-700 hover:text-surface-900 underline cursor-pointer">
                      pick a file from your computer
                      <input
                        type="file"
                        accept=".zip"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) { setFile(f); setValidationError(null); }
                        }}
                      />
                    </label>
                  </p>
                </div>
                <p className="text-xs text-surface-500">Zip files up to 20 MB</p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* How to get the code out */}
      {help && (
        <div role="alert" className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 mb-6 text-sm text-amber-900">
          <p className="font-semibold">{help.title}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {help.steps.map((step) => <li key={step}>{step}</li>)}
          </ul>
          <p className="mt-2">The free check takes a GitHub link or a zip. Publishing later needs the code on GitHub.</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center justify-between rounded-lg bg-red-50 border border-red-200 px-4 py-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
            {needsGitHubAccess(error) && (
              <Button type="button" size="sm" variant="secondary" onClick={connectGitHub} className="mt-3 gap-2">
                <Github aria-hidden="true" className="h-4 w-4" />
                {hasGitHub ? "Reconnect with GitHub" : "Continue with GitHub"}
              </Button>
            )}
          </div>
          <button onClick={handleScan} className="text-xs text-red-600 hover:text-red-800 font-medium cursor-pointer shrink-0 ml-3">
            Try again
          </button>
        </div>
      )}

      {/* Progress */}
      {scanning && progress && (
        <div className="flex items-center gap-2 rounded-lg bg-surface-50 border border-surface-200 px-4 py-3 mb-6">
          <Loader2 className="h-4 w-4 text-surface-500 animate-spin shrink-0" />
          <p className="text-sm text-surface-600">{progress}</p>
        </div>
      )}

      {/* Submit */}
      <div className="flex gap-3">
        <Button
          size="lg"
          className="flex-1 gap-2"
          onClick={handleScan}
          disabled={scanning}
        >
          {scanning ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Checking your app...
            </>
          ) : (
            <>
              Check my app for free
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
        <Link
          to="/scan/demo"
          onClick={() => trackEvent("CTA Clicked", { location: "scan", action: "try_demo" })}
        >
          <Button size="lg" variant="secondary" className="gap-2 whitespace-nowrap">
            Try demo
          </Button>
        </Link>
      </div>

      {/* What we look at */}
      <div className="mt-16">
        <h2 className="text-center text-sm font-medium text-surface-500 mb-8">
          Here's what we look at
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { text: "Does your app have an icon?", detail: "Google Play requires one" },
            { text: "Is there a loading screen?", detail: "Makes your app look polished" },
            { text: "Are your app's settings correct?", detail: "Name, version, permissions" },
            { text: "Are any passwords exposed?", detail: "We catch hidden security risks" },
            { text: "Is there a privacy policy?", detail: "Required by Google Play" },
            { text: "Is your app ready to build?", detail: "We check the full setup" },
          ].map((item) => (
            <div key={item.text} className="flex items-start gap-2.5 rounded-xl bg-white border border-surface-200 px-4 py-3.5">
              <CheckCircle2 className="h-4 w-4 text-primary-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-surface-700">{item.text}</p>
                <p className="text-xs text-surface-500">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reassurance */}
      <div className="mt-12 text-center">
        <p className="text-sm text-surface-500">
          Your code is analyzed, not shared. If you upload a zip, we keep it in private storage so we can write your store page.
        </p>
      </div>
    </div>
    </>
  );
};
