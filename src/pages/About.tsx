import { Link } from "react-router-dom";
import { Rocket, Scan, Wrench, Globe, Layers, Shield, ArrowRight } from "lucide-react";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { PageBand } from "@/components/PageBand";
import { bandTitle, primaryCta } from "@/components/ui/styles";

export const About = () => {
  useDocumentHead({
    title: "About",
    description: "Shippabel helps people who built an app with AI tools get it onto Google Play, without the technical headache.",
  });
  return (
    <>
    <PageBand width="max-w-3xl">
      <h1 className={bandTitle}>
        Get your app on the App Store and Google Play — without the headache
      </h1>
      <p className="mt-5 text-lg leading-relaxed">
        Shippabel is built for people who used AI to build their app. You wrote the code (or had Claude do it).
        We handle everything it takes to get from "it works on my machine" to "live on the App Store and Google Play."
      </p>
    </PageBand>

    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-surface-900 mb-3">Why we built this</h2>
        <div className="space-y-4 text-surface-500 leading-relaxed">
          <p>
            Publishing an app sounds simple. It isn't. The App Store and Google Play have hundreds of requirements —
            icons in 12 sizes, privacy manifests, permission strings, metadata limits, screenshot dimensions,
            and a review process that rejects apps for reasons most developers have never heard of.
          </p>
          <p>
            Most tools assume you already know all of this. Shippabel doesn't. We assume you built something
            great and just want people to use it. We take care of the technical maze so you don't have to learn it.
          </p>
        </div>
      </div>

      <div className="border-t border-surface-100 pt-12 mb-12">
        <h2 className="text-2xl font-bold text-surface-900 mb-8">What Shippabel does</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { icon: Scan, title: "Readiness check", desc: "We scan your app against Google Play requirements and show you exactly what needs fixing." },
            { icon: Wrench, title: "Auto-fix issues", desc: "Most problems are one click away from being solved. We push fixes automatically." },
            { icon: Shield, title: "Security scan", desc: "We catch exposed API keys, passwords, and secrets in your code before the stores do." },
            { icon: Globe, title: "AI-written store page", desc: "We generate your app name, description, and keywords in three styles. Pick your favourite." },
            { icon: Layers, title: "Professional screenshots", desc: "Upload screenshots from your device. We frame them in store-ready device mockups." },
            { icon: Rocket, title: "Submission & tracking", desc: "We submit to Google Play and keep you updated in plain language until you're approved." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-50 flex items-center justify-center">
                <Icon className="h-5 w-5 text-primary-700" />
              </div>
              <div>
                <h3 className="font-semibold text-surface-900 mb-1">{title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-surface-100 pt-12 mb-12">
        <h2 className="text-2xl font-bold text-surface-900 mb-4">Who is it for?</h2>
        <p className="text-surface-500 leading-relaxed mb-4">
          Shippabel is made for indie developers, solo founders, and AI-assisted builders — anyone who built
          something with tools like Claude, Cursor, Bolt, or Lovable and wants to ship it without hiring a
          mobile developer just to get through the stores.
        </p>
        <p className="text-surface-500 leading-relaxed">
          If you've ever stared at an App Store or Google Play rejection wondering what you did wrong,
          Shippabel is for you.
        </p>
      </div>

      <div className="rounded-xl bg-kraft p-8 text-center">
        <h2 className="text-xl font-bold text-surface-900 mb-2">Ready to ship?</h2>
        <p className="text-surface-900 mb-6">
          Paste a link to your app and we'll tell you exactly what it needs to get approved.
        </p>
        <Link to="/scan" className={primaryCta}>
          Check my app <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
    </>
  );
};
