// Counts a visit to an answer page, the same way PageViewTracker does for the rest of the site. The answer pages have
// no React and no login code, so the owner is recognized by the login the site has saved in the browser.
import { buildPageView, sendPageView, shouldCount } from "./lib/pageViews";

const isAdmin = Object.keys(localStorage).some(
  (key) => /^sb-.+-auth-token$/.test(key) && /"is_admin":\s*true/.test(localStorage.getItem(key) ?? ""),
);
const { hostname, pathname, search, origin } = window.location;

if (shouldCount({ hostname, pathname, doNotTrack: navigator.doNotTrack === "1", isAdmin })) {
  sendPageView(buildPageView(pathname, search, document.referrer, !document.referrer.startsWith(origin)));
}
