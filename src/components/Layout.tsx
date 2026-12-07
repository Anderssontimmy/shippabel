import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { LogoMark } from "@/components/Logo";
import { sunCta } from "@/components/ui/styles";

// Linked from the footer of every page, so the guides people search for are one click from anywhere.
const popularGuides = [
  { label: "Publish a Lovable app", slug: "publish-lovable-app" },
  { label: "Publish a Cursor app", slug: "publish-cursor-app-to-google-play" },
  { label: "Publish a Bolt app", slug: "publish-bolt-app-to-google-play" },
  { label: "Google Play's 12-tester rule", slug: "google-play-12-testers-rule" },
  { label: "What it costs to publish an app", slug: "how-much-does-it-cost-to-publish-an-app" },
];

export const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    ...(user ? [{ to: "/dashboard", label: "My Apps" }] : []),
    { to: "/about", label: "About" },
    ...(user ? [{ to: "/scan", label: "Check App" }] : []),
    { to: "/pricing", label: "Pricing" },
    ...(user ? [{ to: "/settings", label: "Settings" }] : []),
    ...(!user ? [{ to: "/login", label: "Log in" }] : []),
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface-900 focus:shadow-lg"
      >
        Skip to content
      </a>
      <header className="on-blue fixed top-0 left-0 right-0 z-50 bg-primary-600 text-white">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2.5 py-2">
            <LogoMark />
            <span className="font-display text-xl font-black tracking-tight [font-stretch:122%]">Shippabel</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`py-2 text-base transition-colors ${
                  location.pathname === link.to
                    ? "font-bold underline decoration-marigold decoration-2 underline-offset-8"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1.5 py-2 text-base text-white/90 hover:text-white transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            )}
            {!user && (
              <Link
                to="/scan"
                className="rounded-lg bg-white px-4 py-2 text-base font-bold text-surface-900 transition-colors hover:bg-surface-100"
              >
                Check your app
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="sm:hidden -mr-3 p-3 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="sm:hidden border-t border-white/25 bg-primary-600 px-6 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-base"
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <button
                onClick={() => { handleSignOut(); setMobileOpen(false); }}
                className="block py-3 text-base cursor-pointer"
              >
                Sign out
              </button>
            )}
            {!user && (
              <Link
                to="/scan"
                onClick={() => setMobileOpen(false)}
                className={`${sunCta} w-full py-3`}
              >
                Check your app
              </Link>
            )}
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">
        <Outlet />
      </main>

      <footer className="on-blue bg-primary-900 text-white/85">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5 text-white">
            <LogoMark />
            <span className="font-display text-base font-black [font-stretch:122%]">Shippabel</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6">
            <Link to="/blog" className="py-2 hover:text-white transition-colors">Guides</Link>
            <Link to="/pricing" className="py-2 hover:text-white transition-colors">Pricing</Link>
            <Link to="/privacy" className="py-2 hover:text-white transition-colors">Privacy</Link>
            <a href="mailto:hello@shippabel.com" className="py-2 hover:text-white transition-colors">hello@shippabel.com</a>
          </div>
        </div>
        <nav aria-label="Popular guides" className="mx-auto max-w-6xl px-6 pb-4 text-sm">
          <ul className="flex flex-wrap justify-center gap-x-6 sm:justify-start">
            {popularGuides.map((guide) => (
              <li key={guide.slug}>
                <Link to={`/blog/${guide.slug}`} className="inline-block py-1.5 hover:text-white transition-colors">{guide.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mx-auto max-w-6xl px-6 pb-8 text-center text-sm text-white/75 sm:text-left">
          Shippabel is not affiliated with Apple or Google.
        </p>
      </footer>
    </div>
  );
};
