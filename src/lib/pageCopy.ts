// The words of the pricing page and the check page. Like landingCopy, the pages draw them and the build writes them
// into each page's static HTML (scripts/prerender.js), so a crawler never reads something a visitor does not.

export const pricingCopy = {
  headline: "Pay once. Get your app live.",
  intro: "No subscriptions. No monthly fees. Just a one-time payment.",
  plans: [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "See exactly what's stopping your app from going live",
      features: [
        "Check unlimited apps",
        "See every problem explained in plain language",
        "AI store page preview",
        "Share your results with anyone",
      ],
    },
    {
      name: "Ship",
      price: "$99",
      period: "one-time",
      description: "Everything you need to get your app live in the store",
      features: [
        "Everything in Free",
        "Auto-fix problems with one click",
        "AI writes your full store page",
        "Professional screenshot frames",
        "Privacy policy created & hosted",
        "We build & submit your app",
        "Track your review status",
      ],
    },
    {
      name: "Unlimited",
      price: "$179",
      period: "one-time",
      description: "For people with more than one app to publish",
      features: [
        "Everything in Ship",
        "Unlimited apps — publish as many as you want",
        "Priority support when you need help",
      ],
    },
  ],
  needsTitle: "What you'll need for a paid plan",
  needs: [
    "A Google Play developer account. Google charges a one-time $25 fee, paid to Google.",
    "Your app's code on GitHub, so we can build it. We only change your repository when you press Fix, Make it Google Play ready or Build. File changes are normal commits you can review and undo in GitHub, and a build adds your app's signing key to the repository's secrets.",
    "A Google service account that lets us upload to your Play Console. Settings walks you through it step by step.",
  ],
  uploadNote:
    "We build and sign your app and upload it to Google Play's internal testing track. Google requires developer accounts created as personal accounts after November 2023 to run a closed test with at least 12 testers for 14 days before an app can be released publicly",
  rulesUrl: "https://support.google.com/googleplay/android-developer/answer/14151465",
  footer: "One-time payment. No subscriptions, no hidden fees.",
};

export const scanCopy = {
  headline: "Is your app ready for the store?",
  intro: "Let's find out. It takes 30 seconds and it's completely free.",
  readOnly: "The free check only reads your code. Nothing in your repository is changed.",
  checksTitle: "Here's what we look at",
  checks: [
    { question: "Does your app have an icon?", why: "Google Play requires one" },
    { question: "Is there a loading screen?", why: "Makes your app look polished" },
    { question: "Are your app's settings correct?", why: "Name, version, permissions" },
    { question: "Are any passwords exposed?", why: "We catch hidden security risks" },
    { question: "Is there a privacy policy?", why: "Required by Google Play" },
    { question: "Is your app ready to build?", why: "We check the full setup" },
  ],
  storage: "Your code is analyzed, not shared. If you upload a zip, we keep it in private storage so we can write your store page.",
};
