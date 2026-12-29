// The answer pages under /answers: one question each, in the words people use when they ask an AI assistant.
// They are written for ChatGPT, Copilot, Bing, Perplexity and Claude. src/lib/answers.ts turns them into static HTML.
// googleIndex decides whether Google may show the page. Left out means false: the page then tells Google's robot, and
// only Google's robot, to leave it out.
import { pricingCopy } from "./pageCopy";

export interface Answer {
  slug: string;
  question: string;
  description: string;
  group: string;
  // the answer in full, understandable without the rest of the page
  lead: string;
  body: string;
  // where Shippabel fits this question, and where it does not
  fit: string;
  sources: [label: string, url: string][];
  // addresses of nearby pages, answers or guides
  related: string[];
  googleIndex?: boolean;
}

// The day every source below was read
export const SOURCES_READ = "2026-12-29";

export const shipPrice = pricingCopy.plans.find((p) => p.name === "Ship")!.price;

const PLAY = "https://support.google.com/googleplay/android-developer/answer";

const table = (head: string[], rows: string[][]) =>
  `<table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`)
    .join("")}</tbody></table>`;

const copyBox = (text: string) => `<pre><code>${text}</code></pre>`;

// Google's 15 percent for a small developer in the markets that have the new fees: 10 percent plus 5 for billing
const afterFee = (price: number) => `$${(Math.round(price * 85) / 100).toFixed(2)}`;

export const ANSWER_GROUPS = [
  "Which tool can do what",
  "Google Play rules",
  "When something does not work",
  "After you publish",
];

const [TOOLS, RULES, TROUBLE, AFTER] = ANSWER_GROUPS as [string, string, string, string];

export const answers: Answer[] = [
  {
    slug: "can-base44-publish-to-app-stores",
    question: "Can Base44 publish to the App Store and Google Play?",
    description: "Yes, on the Builder plan or higher. Base44 makes the store files, and you send them in from your own Apple and Google accounts. What each side does.",
    group: TOOLS,
    lead: "Yes. Base44 can make the files both stores need, on its Builder plan or higher, and you send them in from your own developer accounts, which cost $25 once at Google and $99 a year at Apple. This is what Base44's own help pages said in December 2026.",
    body: `<h2>Who does what</h2>
${table(["", "Google Play", "App Store"], [
  ["Base44 makes", "An AAB file, already signed", "An IPA file, already signed"],
  ["Who uploads it", "You download it and upload it in Play Console", "The app's owner can upload straight from Base44, without a Mac"],
  ["Account you need", "Google Play developer account", "Apple Developer Program"],
  ["Extra wait", "A test with 12 people for 14 days, if your account is personal and made after November 13, 2023", "None of that kind"],
  ["Selling digital things in the app", "Not possible, Base44 has no Google Play Billing", "Possible with Apple In-App Purchase"],
])}
<h2>The last row surprises people</h2>
<p>If your app sells a premium plan, credits or a course, Base44 says its Android app cannot sell it. You can sell it on the web version and let people who have paid sign in on Android. Base44 also tells you not to add a button in the Android app that sends people to your website to pay.</p>
<p>Bookings, coaching and goods you ship are different. Those can be paid with Stripe or another provider in both apps.</p>
<h2>Do these before you make the files</h2>
<ol>
<li>Publish your app in Base44. The store app shows your published app, so nothing works until that is done.</li>
<li>Run Base44's store scan. It is included in the Free plan, so you can see the problems before you pay for Builder.</li>
<li>Ask the AI chat for a "Delete account" option if people can sign up. Base44 apps do not have one from the start, and <a href="/answers/account-deletion-google-play">both stores ask for it</a>.</li>
<li>Have a privacy policy that can be opened from your app's main pages.</li>
<li>Make a test account the reviewers can sign in with.</li>
</ol>
<h2>Do you need a new store version for every change?</h2>
<p>Usually not. A Base44 store app opens the version you have published, so most changes show up the next time someone opens it. You make new files when the name, the icon, the opening screen or a phone permission changes. Other tools work differently: <a href="/answers/update-app-after-publishing">see the comparison</a>.</p>`,
    fit: `If your app lives in Base44, use Base44's own store files. You do not need Shippabel for that. We can help if you have moved the code to your own GitHub and it is a plain Vite web app. We cannot wrap Base44 projects built with TanStack Start. <a href="/blog/publish-base44-app">How to tell which kind you have</a>.`,
    sources: [
      ["Base44: preparing your app for app stores", "https://docs.base44.com/documentation/building-your-app/preparing-your-app-for-app-stores"],
      ["Base44: submitting your app to the App Store", "https://docs.base44.com/documentation/building-your-app/submitting-to-the-app-store"],
      ["Base44: using the app you built on mobile", "https://docs.base44.com/Building-your-app/using-your-app-on-mobile"],
      ["Google: testing requirements for new personal accounts", `${PLAY}/14151465`],
    ],
    related: ["/answers/can-lovable-publish-to-app-stores", "/answers/can-i-use-stripe-in-a-google-play-app", "/blog/google-play-developer-account-setup"],
  },
  {
    slug: "can-lovable-publish-to-app-stores",
    question: "Can Lovable publish my app to the App Store and Google Play?",
    description: "Yes, with Lovable's mobile apps (beta). It uploads to Apple for you, but for Google Play you download a file and upload it yourself. Old projects need a step first.",
    group: TOOLS,
    lead: "Yes, if you let Lovable build a mobile app, a feature that was still in beta in December 2026. Lovable then uploads the iPhone version to Apple for you, while for Google Play you download a signed file and upload it yourself in Play Console.",
    body: `<h2>It depends on what you have today</h2>
${table(["Your project", "What to do", "What it costs besides the store fees"], [
  ["A newer Lovable website (TanStack Start)", "Ask Lovable to add an iPhone and Android app to the project", "Lovable credits, like any other build"],
  ["An older Lovable website (React and Vite)", "Upgrade it to TanStack Start first, then add the app", "Most upgrades use 10 to 35 credits, then credits for the app"],
  ["An older website you want to keep exactly as it is", "Wrap it as an Android app instead", `Your own work, or ${shipPrice} once with Shippabel, Google Play only`],
  ["Only an idea", "Write \"iPhone and Android app\" in your first message", "Lovable credits"],
])}
<p>To see which kind you have, open the project's code and look in <code>package.json</code> for <code>@tanstack/react-start</code>. If it is there, you have the newer kind.</p>
<h2>A new app or your website in a wrapper?</h2>
<p>These are two different things. Lovable's mobile app gets its own screens, written for phones, and shares the database and the user accounts with your website. A wrapped app shows the web pages you already have.</p>
<ul>
<li><strong>Take Lovable's mobile app</strong> if you want the iPhone too, or things like background location.</li>
<li><strong>Take a wrapper</strong> if the website already feels right on a phone, you only need Android, and you do not want to rebuild and test every screen again.</li>
</ul>
<h2>Five things to know before you start</h2>
<ol>
<li>Lovable cannot remove the mobile app from a project once it has been added. Try it in a copy of the project if you are unsure.</li>
<li>Only the project's owner can download the Google Play file.</li>
<li>Lovable keeps the upload key that signs your Android app and does not let you download it. If the project is deleted, the key goes 60 days later, and you have to ask Google for a reset.</li>
<li>If the app uses sign-in or saved data, your Lovable website must stay published. Otherwise the installed apps can stop working.</li>
<li>Google's <a href="/blog/google-play-12-testers-rule">test with 12 people for 14 days</a> still applies to new personal accounts. Lovable cannot run it for you.</li>
</ol>`,
    fit: `For a newer Lovable project, use Lovable's own mobile app. Shippabel cannot wrap those yet, so do not buy a plan for one. For an older Vite project that you want on Google Play as it is, the <a href="/scan">free check</a> tells you what is missing, and the build and upload cost ${shipPrice} once.`,
    sources: [
      ["Lovable: build iPhone and Android apps", "https://docs.lovable.dev/features/mobile-apps"],
      ["Lovable: publish a mobile app to Google Play", "https://docs.lovable.dev/features/mobile-apps-google-play"],
      ["Lovable: publish a mobile app to the App Store", "https://docs.lovable.dev/features/mobile-apps-app-store"],
      ["Lovable: upgrade a project to TanStack Start", "https://docs.lovable.dev/features/upgrade-to-tanstack-start"],
    ],
    related: ["/blog/publish-lovable-app", "/answers/publish-iphone-app-without-a-mac", "/answers/can-base44-publish-to-app-stores"],
  },
  {
    slug: "publish-iphone-app-without-a-mac",
    question: "Can I publish an iPhone app without a Mac?",
    description: "Yes. A service with Macs in the cloud can build and upload the app for you. What it takes, which tools do it, and what Apple still asks you to do yourself.",
    group: TOOLS,
    lead: "Yes. An iPhone app has to be built on a Mac, but it does not have to be your Mac: services such as Expo, Lovable and Base44 build it on theirs and send it to Apple. You still need your own Apple Developer Program membership, $99 a year in December 2026.",
    body: `<h2>Ways to do it from Windows, Linux or a Chromebook</h2>
${table(["Way", "Works for", "Who uploads to Apple"], [
  ["Expo's cloud build", "Apps made with Expo or React Native, for example a Bolt mobile app", "Expo's submit command, from Windows, Linux or Mac"],
  ["Lovable mobile apps (beta)", "Projects made in Lovable", "Lovable, straight to TestFlight"],
  ["Base44 store files", "Projects made in Base44, Builder plan or higher", "Base44, if you own the app or run the workspace"],
  ["A rented Mac over the internet", "Everything else, such as a wrapped website", "You, with Apple's Transporter or Xcode"],
])}
<p>Apple's own service, Xcode Cloud, also builds on Apple's computers, and 25 hours a month are part of the membership. But you start from Xcode, which only runs on a Mac.</p>
<h2>What nobody can do for you</h2>
<ul>
<li><strong>Join the Apple Developer Program.</strong> Apple checks your legal name. Your name is shown as the seller of the app if you join as a private person.</li>
<li><strong>Accept Apple's agreements</strong> and create the key that lets the service upload.</li>
<li><strong>Test on a real iPhone.</strong> TestFlight is Apple's app for that. Borrow a phone if you do not have one.</li>
<li><strong>Answer Apple's reviewer.</strong> Questions and rejections come to you.</li>
</ul>
<h2>Two reasons apps from AI tools get stopped</h2>
<p><strong>It is only a website.</strong> Apple's rule 4.2 says an app must be more than "a repackaged website". A web app in a wrapper can be fine, but it needs to do something useful and feel like an app.</p>
<p><strong>Someone else sends it in.</strong> Rule 4.2.6 says apps from an app generation service are rejected unless the owner of the content submits them. So the app goes in from your account and not from the service's.</p>
<h2>One thing to ask before you pay anyone</h2>
<p>Since April 28, 2026, Apple only takes apps built with Xcode 26 or later. Ask which version the service builds with. If the answer is older, the upload will be refused.</p>`,
    fit: `Shippabel cannot do this today. We only publish to Google Play, where no Mac is needed. If you want both stores, pick an iPhone route from the table first and see whether it also gives you the Android file. If it does, you do not need us.`,
    sources: [
      ["Expo: submit to the Apple App Store", "https://docs.expo.dev/submit/ios/"],
      ["Apple: App Review Guidelines", "https://developer.apple.com/app-store/review/guidelines/"],
      ["Apple: upcoming requirements", "https://developer.apple.com/news/upcoming-requirements/"],
      ["Apple: enrollment", "https://developer.apple.com/programs/enroll/"],
      ["Apple: Xcode Cloud", "https://developer.apple.com/xcode-cloud/"],
      ["Lovable: publish a mobile app to the App Store", "https://docs.lovable.dev/features/mobile-apps-app-store"],
      ["Base44: submitting your app to the App Store", "https://docs.base44.com/documentation/building-your-app/submitting-to-the-app-store"],
    ],
    related: ["/answers/can-lovable-publish-to-app-stores", "/answers/can-base44-publish-to-app-stores", "/blog/how-much-does-it-cost-to-publish-an-app"],
  },
  {
    slug: "connect-claude-or-chatgpt-to-google-play",
    question: "Can I connect Claude or ChatGPT to Google Play Console?",
    description: "Yes, through Google's Play Developer API and a service account. What an assistant can do there, what it cannot, and a simpler way if you only want your reviews read.",
    group: TOOLS,
    lead: "Yes. Claude Code and other assistants that run on your computer can use Google's Play Developer API with a key called a service account. If you only want your reviews read, it is easier to download them as a CSV file from Play Console and give the file to ChatGPT or Claude.",
    body: `<h2>What works and what does not</h2>
${table(["You want to", "Through the API?", "Good to know"], [
  ["Read and answer reviews", "Yes", "Only reviews with text, only from the live app, and only from the last week. A reply can be at most 350 characters"],
  ["Read older reviews", "No", "Download the CSV file in Play Console"],
  ["Upload a new version", "Yes", "To an app that is already in Play Console"],
  ["Change the store text", "Yes", "Read it through before it goes live"],
  ["Create the app the first time", "No", "You do it by hand in Play Console"],
  ["Get past Google's 14-day test", "No", "It takes 12 real people"],
])}
<h2>The easy way: reviews in a file</h2>
<p>Download the reviews from Play Console, attach the file in ChatGPT or Claude, and write:</p>
${copyBox("These are the reviews of my Android app. Group them by problem, most common first. For each problem: how many reviews mention it, one short quote, and which app version it started in if the file shows it. Then write a reply of at most 350 characters to each review with 1 or 2 stars. Do not promise a date for a fix.")}
<h2>The connected way</h2>
<ol>
<li>Create a project in Google Cloud and turn on the Google Play Developer API there.</li>
<li>Create a service account in the project and download its key, a JSON file.</li>
<li>In Play Console, open Users and permissions, invite the service account's email address and give it as few rights as possible. For reviews it needs "Reply to reviews".</li>
<li>Save the key outside your app's folder, so that it never ends up on GitHub.</li>
<li>Tell the assistant where the file is and what it may do. Ask it to show each reply before it is sent.</li>
</ol>
<h2>Be careful with ready-made connectors</h2>
<p>There are small programs, often called MCP servers, that connect an assistant to Google Play. The ones we found were made by private developers and not by Google. The key you give such a program can change your store page or release a version, so only use one you have reason to trust, and do not give it release rights if you only want to read reviews.</p>`,
    fit: `Shippabel uses the same kind of service account to put your finished build in your internal testing track, and the settings page shows each step of creating one. It does not read or answer reviews. If Claude Code can already build and upload your app, you may not need us. <a href="/blog/publish-claude-code-app">What Claude Code can prepare</a>.`,
    sources: [
      ["Google: getting started with the Play Developer API", "https://developers.google.com/android-publisher/getting_started"],
      ["Google: reply to reviews through the API", "https://developers.google.com/android-publisher/reply-to-reviews"],
      ["Google: edits, how the API changes an app", "https://developers.google.com/android-publisher/edits"],
      ["Google: create and set up your app", `${PLAY}/9859152`],
    ],
    related: ["/blog/publish-claude-code-app", "/answers/api-keys-in-my-app", "/answers/update-app-after-publishing"],
  },
  {
    slug: "google-play-production-access-answers",
    question: "What should I write when I apply for production access on Google Play?",
    description: "The questions Google asks after your 14-day test, what a good answer contains, a text to fill in, and what to do if Google asks you to keep testing.",
    group: RULES,
    lead: "Write what your testers really did, what they told you and what you changed because of it. Google asks this of everyone with a personal account made after November 13, 2023, once 12 testers have been in the closed test for 14 days in a row, and usually answers within seven days.",
    body: `<h2>The three parts of the form</h2>
${table(["Part", "Google asks", "Have this ready"], [
  ["Your closed test", "How easy it was to find testers, whether they used all features, whether they used the app like real users would, what they said and how you collected it", "Who the testers were, how they reached you, three or four things they said"],
  ["Your app", "Who it is for, what value it gives, how many installs you expect the first year", "One precise sentence about the user. A modest number"],
  ["Ready for production", "What you changed after the test and how you decided the app was ready", "A list of versions with what each one fixed"],
])}
<p>Press Next on every page. Google warns that your answers are lost if you leave a page without doing so, so write them in a document first.</p>
<h2>A text to fill in</h2>
<p>Replace everything in brackets. Take away what is not true for you.</p>
${copyBox(`I found the testers among [colleagues, members of my running club, friends]. [14] people joined and stayed for the whole test, [date] to [date].

They used [logging a run, the weekly summary and sharing]. Fewer people used [the export], because [they had no reason to in two weeks]. A normal user would [open it after each run, about three times a week], and the testers did [the same / less, because ...].

I collected feedback by [a form linked in the app and a group chat]. The most common points were:
1. [The save button was hidden behind the keyboard]
2. [The app showed an empty page without internet]

I released [3] updates during the test. Version [4] fixed point 1 and version [5] fixed point 2. [Two testers] checked both on their own phones.

I consider the app ready because [there were no crashes in the last week, every screen has been opened by at least five people, and the sign-in details for the reviewer work].`)}
<h2>Keep notes from the first day</h2>
<p>The form is easy if you have written things down, and hard if you have not. Note the date, who said what, and which version you sent out. An update during the test does not start the 14 days over, so fix things while the test runs.</p>
<h2>If Google wants more testing</h2>
<p>Google gives two examples of why: fewer than 12 testers were still in the test, or they did not use the app enough. Someone who leaves and comes back starts again from day one. So:</p>
<ul>
<li>Check the number of testers in Play Console before you apply, not only at the start.</li>
<li>Fill up with a few extra people, since some will leave.</li>
<li>Send a small task every few days, such as "add a second list and delete it".</li>
<li>Apply again when they have been in for 14 days in a row and you have something new to tell.</li>
</ul>`,
    fit: `Shippabel does not find testers and does not write this form for you, since only you know what happened in the test. What we do is build new versions for you to upload while the test runs. That is part of the ${shipPrice} you pay once for an app. New to the rule? <a href="/blog/google-play-12-testers-rule">How the 12-tester test works</a>.`,
    sources: [
      ["Google: app testing requirements for new personal developer accounts", `${PLAY}/14151465`],
      ["Lovable: publish a mobile app to Google Play (updates do not restart the 14 days)", "https://docs.lovable.dev/features/mobile-apps-google-play"],
    ],
    related: ["/blog/google-play-12-testers-rule", "/blog/google-play-testing-tracks-explained", "/answers/share-android-app-without-publishing"],
  },
  {
    slug: "does-google-play-accept-apps-made-with-ai",
    question: "Does Google Play accept apps made with AI?",
    description: "Yes, Google's rules look at what the app does and not at who wrote the code. When the AI rules do apply, and what Apple asks for as well.",
    group: RULES,
    lead: "Yes. We found nothing in Google Play's rules in December 2026 that stops an app because AI wrote the code. The rules for AI are about apps that create text, pictures or voices for their users, and those must have a way to report bad content inside the app.",
    body: `<h2>Built with AI, or uses AI?</h2>
${table(["Your app", "Google's AI rule applies?", "What to do"], [
  ["Lovable, Cursor or Claude wrote the code, no AI inside", "No", "Follow the same rules as everyone else"],
  ["A chatbot is the main thing", "Yes", "Add a report button by every answer"],
  ["Makes pictures or video from a text or a photo", "Yes", "Add a report button, and block what is not allowed"],
  ["Only summarizes text that people wrote", "No, Google leaves these out", "Nothing extra"],
  ["Suggests a wording in an app that mainly does something else", "No, Google leaves these out", "Nothing extra"],
  ["Copies a real person's voice or face", "Yes", "Do not allow it to be used for fraud or sexual pictures"],
])}
<h2>What the report button has to do</h2>
<p>People must be able to report offensive content without leaving the app. Google also wants you to use the reports to improve your filters. A small flag next to each answer is enough to start with. Give your AI tool this:</p>
${copyBox("Add a small \"Report\" button next to every AI answer. When someone presses it, let them pick a reason (offensive, dangerous, wrong, other), save the answer, the reason and the time in the database, and show \"Thank you, we will look at it\". Do not open an email program or a website. Then make a simple page where only I can read the reports.")}
<h2>What usually stops apps made with AI</h2>
<p>It is seldom the AI. These are Google's ordinary rules, but they hit fast-built apps harder:</p>
<ul>
<li><strong>The same app many times.</strong> Google does not allow several apps with nearly the same function and content. Ten versions of one quiz should be one app.</li>
<li><strong>A copy with nothing new.</strong> An app that gives the same experience as others already in the store can be removed.</li>
<li><strong>Things that do not work.</strong> AI tools leave behind buttons and pages that were never finished. Press every one.</li>
<li><strong>The wrong answers in the forms.</strong> If your app sends what people write to an AI company, that is data leaving the phone, and it belongs in the <a href="/blog/google-play-data-safety-form">Data safety form</a>.</li>
</ul>
<h2>And Apple?</h2>
<p>Apple does not forbid AI-written code either. Two of its rules matter here: you must tell people and get a clear yes before you share their personal data with an AI company, and an app must be more than a website in a wrapper.</p>`,
    fit: `Run the <a href="/scan">free check</a> if a tool built your app and you are not sure what it left behind. It finds missing settings and certain secret keys in the code, but it does not try the buttons for you. If the app is a kind we can build, publishing it on Google Play costs ${shipPrice} once.`,
    sources: [
      ["Google: AI-Generated Content policy", `${PLAY}/13985936`],
      ["Google: understanding the AI-Generated Content policy", `${PLAY}/14094294`],
      ["Google: spam and minimum functionality", `${PLAY}/9899034`],
      ["Apple: App Review Guidelines, 4.2 and 5.1.2", "https://developer.apple.com/app-store/review/guidelines/"],
    ],
    related: ["/blog/google-play-review-what-they-check", "/answers/api-keys-in-my-app", "/answers/account-deletion-google-play"],
  },
  {
    slug: "google-play-shows-my-name-and-address",
    question: "Will Google Play show my name and home address?",
    description: "Your legal name and country, yes. Your full address if you earn money from the app or have an organization account. What is shown in each case and what you can choose.",
    group: RULES,
    lead: "Google Play shows your legal name, your country and a contact email if you have a personal account. Your full address is shown as well if you make money from the app on Google Play, for example through a price or in-app purchases. This is from Google's account rules as they read in December 2026.",
    body: `<h2>What strangers can see</h2>
${table(["", "Personal, free app", "Personal, earns money", "Organization"], [
  ["Developer name (you choose it)", "Shown", "Shown", "Shown"],
  ["Legal name", "Shown", "Shown", "Shown"],
  ["Country", "Shown", "Shown", "Shown"],
  ["Full address", "Not shown", "Shown", "Shown"],
  ["Developer email", "Shown", "Shown", "Shown"],
  ["Phone number", "Not shown in most countries", "Not shown in most countries", "Shown"],
])}
<p>Some countries ask for more. Developers in South Korea with a personal account, for example, have a phone number shown. In the EU, the EEA and the UK the page also says whether you are a trader.</p>
<h2>What you can do about it</h2>
<ul>
<li><strong>Choose the developer name.</strong> It is what people see first, it does not have to be your own name, and you can change it later. Your legal name is still on the page.</li>
<li><strong>Use an email address for this only.</strong> It is public and gets spam. You must be able to read it, because Google sends a code there.</li>
<li><strong>Look before you publish.</strong> In Play Console, open Account details and then Play developer profile. That page shows what others will see.</li>
<li><strong>Start without payments.</strong> If the address is what worries you, publish the app free and without purchases first.</li>
</ul>
<p>Do not write a false address. Google checks your identity against the payments profile, and wrong information can get the account restricted and the apps removed.</p>
<h2>Is an organization account more private?</h2>
<p>It is the opposite for most people. It shows the address and phone number of the organization, and for a one-person business that is often the home address. It also needs a D-U-N-S number, which is free but can take up to 30 days. The gain is that organizations do not have to run the 12-tester test.</p>
<h2>How is it on the App Store?</h2>
<p>If you join Apple's program as a private person, your legal name is shown as the seller. If you join as an organization, the organization's name is shown instead.</p>`,
    fit: `The app is published from your own Google account, also when you use Shippabel, so it is your name on the store page and not ours. We cannot hide it. The account costs $25 once, paid to Google. <a href="/blog/google-play-developer-account-setup">How to create the account, step by step</a>.`,
    sources: [
      ["Google: required information for a developer account", `${PLAY}/13628312`],
      ["Google: view and manage your developer account information", `${PLAY}/13634081`],
      ["Google: requirements for specific countries", `${PLAY}/6223646`],
      ["Apple: enrollment", "https://developer.apple.com/programs/enroll/"],
    ],
    related: ["/blog/google-play-developer-account-setup", "/answers/share-android-app-without-publishing", "/answers/can-i-use-stripe-in-a-google-play-app"],
  },
  {
    slug: "account-deletion-google-play",
    question: "Does my app need a delete account button for Google Play?",
    description: "Yes, if people can create an account in it. You need a way in the app and a web page. The rules in plain words, a page text to copy and a prompt for your AI tool.",
    group: RULES,
    lead: "Yes, if people can create an account in your app. Google Play then wants two things: a way to delete the account from inside the app, and a web page where someone who has already removed the app can ask for the same thing. An app without accounts does not need either.",
    body: `<h2>Does it count as an account?</h2>
${table(["In your app", "Delete function needed?"], [
  ["People sign up with email, phone or Google", "Yes"],
  ["Signing up is optional", "Yes, as soon as it is possible"],
  ["The app sends people to your website to sign up", "Yes"],
  ["Everything is saved on the phone only, no sign-up", "No"],
])}
<h2>What Google wants to see</h2>
<ul>
<li>The way to delete is easy to find, for example under the account settings.</li>
<li>The data that belongs to the account is deleted too. If you must keep something, such as receipts, you say so.</li>
<li>The web page works, names your app or developer name as it stands in the store, and lets people ask for deletion without installing the app again.</li>
<li>The address of that page is filled in under Data safety in Play Console. Without answers there, you cannot publish the app or an update.</li>
</ul>
<p>The button in the app may lead to the web page. You do not have to build it twice.</p>
<h2>A page to copy</h2>
<p>Put it at an address of its own, such as yourapp.com/delete-account.</p>
${copyBox(`Delete your [app name] account

[App name] is made by [developer name as shown on Google Play].

In the app: open Settings, choose Account, then Delete account.

Without the app: send an email to [address] from the email you signed up with, and write "Delete my account". We answer within [number] days.

What we delete: your profile, your sign-in and [what you have saved].
What we keep: [receipts, for as long as the law requires / nothing].

[If you have a subscription, cancel it first in Google Play. Deleting the account does not stop the payments.]`)}
<h2>A prompt for Lovable, Bolt, Cursor or Claude</h2>
${copyBox("Add account deletion. Under Settings, add \"Delete account\" with a question before it happens. When the user confirms, delete the user's rows in every table, the files they uploaded and the sign-in itself. Do this on the server and make sure a user can only delete their own account. Then sign the user out. List every table you delete from, and tell me if any personal data is left anywhere.")}
<p>Try it with a test account. Then look in the database and see that the rows are gone. AI tools often delete the profile but leave the sign-in, so the person can still log in.</p>
<h2>Apple has the same rule</h2>
<p>An app on the App Store with sign-up must offer deletion inside the app. The button may open the web page where they finish, but it has to be there, so build it if you are aiming for both stores.</p>`,
    fit: `Shippabel's check does not test whether your delete button works, so do that yourself before you upload. We help with the rest of the way to Google Play: settings, store text, build and upload. <a href="/blog/app-privacy-policy-guide">What the privacy policy must say about deletion</a>.`,
    sources: [
      ["Google: account deletion requirements", `${PLAY}/13327111`],
      ["Apple: App Review Guidelines, 5.1.1 (v)", "https://developer.apple.com/app-store/review/guidelines/"],
    ],
    related: ["/blog/google-play-data-safety-form", "/blog/app-privacy-policy-guide", "/answers/does-google-play-accept-apps-made-with-ai"],
  },
  {
    slug: "can-i-use-stripe-in-a-google-play-app",
    question: "Can I use Stripe in an app on Google Play?",
    description: "For physical goods and real services, yes. For digital things such as a premium plan, Google's own billing is the main rule. What goes where, and what Google keeps.",
    group: RULES,
    lead: "Yes for things in the real world, such as goods you ship, bookings and food. No, as a main rule, for digital things used in the app, such as a premium plan or credits: they have to go through Google Play's billing system, apart from special programs in some countries. This is Google's payments policy as read in December 2026.",
    body: `<h2>Which side are you on?</h2>
${table(["You sell", "Stripe", "Google Play billing"], [
  ["Goods you ship", "Yes", "Not allowed"],
  ["A gym membership, a ride, a haircut", "Yes", "Not allowed"],
  ["Money sent between people", "Yes", "Not allowed"],
  ["Premium features or no ads", "No", "Required"],
  ["Credits for AI answers or pictures", "No", "Required"],
  ["An online course used in the app", "No", "Required"],
  ["Storage or a business tool in the cloud", "No", "Required"],
])}
<h2>What about a link to my website?</h2>
<p>A button that takes people from the app to your own payment page is not allowed for digital things, unless you have joined one of Google's programs. But the app may be free to use for people who have already paid. They buy on your website, sign in to the app and get what they paid for. Google accepts that you write a plain sentence such as "Go to our website to upgrade", without a link.</p>
<h2>The exceptions</h2>
<p>Google has programs for other ways to pay in the United States, the EEA, India and South Korea, among others. You must sign up, follow the program's rules and in many cases still pay Google a fee. In the United States the rules have changed several times because of a court case with Epic Games, and fees on such payments have to be reported since October 1, 2026. For a first app it is simpler to use Google's billing or sell on your website.</p>
<h2>What Google keeps</h2>
<p>Google lists two sets of fees, depending on whether the new ones have reached your buyer's country. For your first million dollars a year, both end up at 15 percent when you use Google's billing: either a flat 15, or 10 plus 5 for billing. On a single sale, before tax, that leaves:</p>
${table(["Price", "Left for you"], [2.99, 4.99, 9.99, 29.99].map((p) => [`$${p}`, afterFee(p)]))}
<p>A developer who has not joined the 15 percent level pays 30 percent in the countries with the older fees, except on subscriptions. So sign up for it before your first sale.</p>
<h2>If your AI tool built a Stripe checkout</h2>
<p>That is common, since it is right for a website. For the Android version you have three choices:</p>
<ol>
<li>Hide the prices and buy buttons in the Android app, and keep selling on the web.</li>
<li>Add Google Play billing. This takes real work: products in Play Console, code in the app and a check on the server that the purchase is real.</li>
<li>Publish the app free first, and add payments when people use it.</li>
</ol>`,
    fit: `Shippabel does not add Google Play billing or change your checkout. If your app sells digital things with Stripe, solve that with one of the three choices above before you pay us or anyone else to publish it.`,
    sources: [
      ["Google: payments policy", `${PLAY}/9858738`],
      ["Google: understanding the payments policy", `${PLAY}/10281818`],
      ["Google: service fees", `${PLAY}/112622`],
      ["Google: policy changes for users in the US", `${PLAY}/15582165`],
    ],
    related: ["/answers/google-play-shows-my-name-and-address", "/blog/how-much-does-it-cost-to-publish-an-app", "/answers/update-app-after-publishing"],
  },
  {
    slug: "share-android-app-without-publishing",
    question: "How do I share my app with family and friends without publishing it?",
    description: "Four ways: a web link, an APK file, Google's internal testing for up to 100 people, or a limited distribution account. Costs, limits and which one to pick.",
    group: RULES,
    lead: "Send a web link if the app works in a browser. If it must be installed on Android, put it in Google Play's internal testing, where up to 100 people you choose can install it without the app being public. That takes a Google developer account, $25 once, but not the test with 12 people.",
    body: `<h2>Four ways side by side</h2>
${table(["Way", "How many", "Cost", "Best when"], [
  ["Web link, added to the home screen", "No limit", "Nothing extra", "The app is a website and needs no store"],
  ["Internal testing on Google Play", "100", "$25 once", "You want updates to arrive by themselves"],
  ["APK file you send", "No fixed limit", "Nothing", "One or two people, or your own phone"],
  ["Limited distribution account", "50 devices", "Nothing", "A hobby or school project outside Google Play"],
])}
<h2>Internal testing, step by step</h2>
<ol>
<li>Create the app in Play Console and upload the AAB file under Internal testing.</li>
<li>Make an email list with the Google addresses your family use on their phones.</li>
<li>Copy the link and send it. They open it, say yes and install the app from Google Play.</li>
<li>When you have a new version, upload it to the same place. Their phones update it like any other app.</li>
</ol>
<p>You can start before the store page is finished. The app cannot be found by searching, and nobody outside your list can install it.</p>
<h2>What is changing for APK files</h2>
<p>Google is starting to require that Android apps come from a developer whose identity has been checked. The first step came on September 30, 2026, and covers certain app stores in Brazil, Indonesia, Singapore and Thailand. In 2027 it will be extended to all apps on certified Android phones around the world. According to Google, people will still be able to install apps from developers who have not been checked, but only after a special setup on the phone.</p>
<p>That is why the limited distribution account exists. It needs neither an ID document nor a fee, and you approve up to 50 devices with a link or a QR code.</p>
<h2>And on iPhone?</h2>
<p>There is no simple file to send. A web link works, or Apple's TestFlight, which needs a $99 a year membership.</p>
<h2>Think about the data</h2>
<p>An app for five people can still leak. If it has a database, make sure that a stranger with the web address cannot read it. <a href="/answers/api-keys-in-my-app">Which keys may be in the app</a>.</p>`,
    fit: `This is close to what Shippabel does today: we build the signed Android file and put it in your internal testing track, and you can stop there if family is all you need. It costs ${shipPrice} once for an app, plus Google's $25. If a web link is enough, save your money.`,
    sources: [
      ["Google: set up an open, closed or internal test", `${PLAY}/9845334`],
      ["Android: developer verification", "https://developer.android.com/developer-verification"],
      ["Android: limited distribution accounts", "https://developer.android.com/developer-verification/guides/limited-distribution"],
      ["Android: developer verification, questions and answers", "https://developer.android.com/developer-verification/guides/faq"],
    ],
    related: ["/blog/google-play-testing-tracks-explained", "/blog/pwa-or-google-play-app", "/answers/google-play-production-access-answers"],
  },
  {
    slug: "google-play-target-api-level-36",
    question: "What does \"your app must target Android 16 (API level 36)\" mean?",
    description: "Your app was built with settings that are too old for Google Play. Which version you need now, how to see which one you have, and how to fix it by tool.",
    group: TROUBLE,
    lead: "It means that the app says it was made for an older Android version than Google Play accepts. Since August 31, 2026, new apps and updates must target Android 16, which has number 36. You change a setting, build the app again and upload the new file. Your users can still have older phones.",
    body: `<h2>Which number do you need?</h2>
${table(["Your situation", "Lowest number", "If you have a lower one"], [
  ["New app", "36", "The upload is refused"],
  ["Update to an app that is out", "36", "The update is refused"],
  ["App that is out and that you do not touch", "35", "New users with newer phones cannot find it. Those who have it keep it"],
])}
<p>Google let developers ask for more time, but only until November 1, 2026. That date has passed. Google normally raises the number once a year, at the end of August, so expect the same message again.</p>
<h2>What decides the number in your app</h2>
${table(["Your app is built with", "Gives you", "What to do"], [
  ["Capacitor 8", "36", "Nothing"],
  ["Capacitor 7", "35", "Upgrade to 8"],
  ["Expo SDK 56, 57 or 58", "36", "Nothing"],
  ["An older Expo version", "Check Expo's table", "Upgrade Expo"],
  ["An online tool that makes APK files", "Ask the maker", "Change tool if they cannot say"],
])}
<p>Upgrading Capacitor is not only a number. An Android folder that was made by the old version stays as it was until somebody changes it.</p>
<h2>How to look it up</h2>
<p>In a Capacitor project, open <code>android/variables.gradle</code> and find <code>targetSdkVersion</code>. In an Expo project, look at the version of <code>expo</code> in <code>package.json</code>. If you only have the finished file, upload it to Play Console and open the App bundle explorer.</p>
<h2>A prompt for your AI tool</h2>
${copyBox("Google Play requires targetSdkVersion 36. Find out what this project targets now and which version of Capacitor or Expo it uses. If it is too old, upgrade by following the official upgrade guide for that version, step by step. Do not only change the number. List every file you change, and tell me what I should test on a phone afterwards.")}
<p>Then test on a phone with a new Android version. Look at the top and bottom of the screen, where buttons can end up under the clock or the navigation bar, and try the camera, files and notifications if you use them.</p>
<h2>Target, minimum and compile</h2>
<p>Three numbers look alike. <strong>Target</strong> is the version the app is made for, and that is the one Google complains about. <strong>Minimum</strong> is the oldest phone that can install it. <strong>Compile</strong> is what the builder used. Raising the target does not shut out old phones.</p>`,
    fit: `When Shippabel wraps a Vite web app, it uses Capacitor 8, which targets 36. If your project already has its own Android folder or an old Expo version, we build it as it is, so upgrade first. The <a href="/scan">free check</a> shows which kind of project you have, but it does not read this number.`,
    sources: [
      ["Google: target API level requirements", `${PLAY}/11926878`],
      ["Capacitor: updating to 8.0", "https://capacitorjs.com/docs/updating/8-0"],
      ["Capacitor: updating to 7.0", "https://capacitorjs.com/docs/updating/7-0"],
      ["Expo: versions and what they target", "https://docs.expo.dev/versions/latest/"],
    ],
    related: ["/blog/apk-vs-aab-google-play", "/answers/update-app-after-publishing", "/blog/turn-a-web-app-into-an-android-app"],
  },
  {
    slug: "google-sign-in-not-working-in-app",
    question: "Why does Google sign-in work on my website but not in my app?",
    description: "Google blocks its sign-in page inside wrapped apps and shows disallowed_useragent. How to tell which of three faults you have, and a prompt that fixes it.",
    group: TROUBLE,
    lead: "Because a wrapped app shows your website in a so-called web view, and Google does not allow its sign-in page to be opened there. You see the error disallowed_useragent. The fix is to let the phone's own Google sign-in or its real browser do that step, and it takes a small change in the app.",
    body: `<h2>Which fault do you have?</h2>
${table(["What happens", "Likely cause", "Fix"], [
  ["\"Error 403: disallowed_useragent\"", "Google's page was opened inside the app", "Use the phone's Google sign-in, or open the browser"],
  ["You sign in, but land on the website in the browser", "Nothing tells the phone to go back to the app", "Add a deep link back to the app"],
  ["Works when you test, fails when installed from Google Play", "Google Play signs the app with another key than yours", "Register that key's fingerprint too"],
])}
<h2>The third one is the hardest to find</h2>
<p>Google Play gives your app a new signature before people install it. Google's sign-in recognizes your app by that signature. If you only registered the key you build with, everything works on your own phone and nothing works for your testers.</p>
<ol>
<li>Upload the app to Google Play once, so that the key exists.</li>
<li>Open the page for Play app signing in Play Console.</li>
<li>Copy the SHA-1 and SHA-256 fingerprints under "App signing key", not the ones under "Upload key".</li>
<li>Add them to your Android client in Google Cloud, or in Firebase if you use that.</li>
</ol>
<p>New apps can have three signing keys, because Google has added a kind that is meant to withstand quantum computers. Google then says that you must register the fingerprints of all three.</p>
<h2>A prompt for your AI tool</h2>
${copyBox("My web app is wrapped as an Android app with Capacitor. Google sign-in fails there, because Google does not allow its sign-in page in a web view. Keep the web version as it is. When the app runs on Android, use native Google sign-in through a maintained Capacitor plugin and pass the ID token to my existing login. If that is not possible, open the sign-in in the system browser and return to the app with a deep link. Do not change the user agent to get around the block. Tell me exactly what to register in Google Cloud and in my login service.")}
<p>Say no if a tool suggests changing the "user agent" so that the app looks like a browser. It goes against Google's rules and can stop working at any time.</p>
<h2>Quick way out</h2>
<p>Offer sign-in with an email and a code as well. It works in a web view, and it means that nobody is locked out while you fix the Google button. Your store reviewer needs a way in too, so make a test account that uses it.</p>
<h2>Does it matter which tool you used?</h2>
<p>Yes. An app that Lovable builds as a mobile app, and one made with Expo, are not websites in a wrapper, so they use the phone's sign-in from the start if you ask for it. Base44 has its own setting where you paste the signing key.</p>`,
    fit: `Shippabel wraps your web app but does not rewrite its sign-in, and the free check does not look for this. If Google is the only way in, fix it first and try it from the internal testing track before you invite testers.`,
    sources: [
      ["Google: OAuth policies, use secure browsers", "https://developers.google.com/identity/protocols/oauth2/policies"],
      ["Google: the disallowed_useragent error", "https://developers.google.com/identity/protocols/oauth2/native-app"],
      ["Google: Play app signing and fingerprints", `${PLAY}/9842756`],
      ["Supabase: deep links for sign-in", "https://supabase.com/docs/guides/auth/native-mobile-deep-linking"],
      ["Base44: submitting your app to Google Play", "https://docs.base44.com/documentation/building-your-app/submitting-to-google-play"],
    ],
    related: ["/blog/turn-a-web-app-into-an-android-app", "/answers/api-keys-in-my-app", "/blog/google-play-testing-tracks-explained"],
  },
  {
    slug: "api-keys-in-my-app",
    question: "Is it safe to have API keys in my app?",
    description: "Some keys are meant to be public and some can empty your account. A table for Supabase, Stripe, OpenAI, Claude, Gemini and Firebase, and what to do about a leak.",
    group: TROUBLE,
    lead: "It depends on the key. Anyone who installs your app can take out what is in it, so only keys made to be public may be there, such as Supabase's publishable key or Stripe's key that starts with pk. Keys for OpenAI, Claude or Gemini, and everything called secret, must stay on a server.",
    body: `<h2>Look up your key</h2>
${table(["Key", "In the app?", "Why"], [
  ["Supabase <code>sb_publishable_</code>, or the older <code>anon</code>", "Yes, with rules on every table", "The rules (Row Level Security) decide what it can read"],
  ["Supabase <code>sb_secret_</code>, or the older <code>service_role</code>", "Never", "It goes past all the rules"],
  ["Stripe <code>pk_live_</code>", "Yes", "It is made to be public and can do very little"],
  ["Stripe <code>sk_live_</code> or <code>rk_live_</code>", "Never", "It is for your server only"],
  ["Firebase key, for Firebase services only", "Yes", "It says which project it is. Your security rules protect the data"],
  ["OpenAI <code>sk-</code>", "Never", "Others can use it and you get the bill"],
  ["Claude <code>sk-ant-</code>", "Never", "The same"],
  ["Gemini key", "Never", "The same. Google says to call Gemini from a server of your own"],
])}
<h2>"But it is in the .env file"</h2>
<p>That does not help in an app or a website. When the app is built, values with names such as <code>VITE_</code>, <code>NEXT_PUBLIC_</code> or <code>EXPO_PUBLIC_</code> are copied into the finished files. The .env file keeps the key out of GitHub at best, not out of the app.</p>
<h2>What to do instead</h2>
<p>Put a small function on a server between the app and the AI service. The app calls your function, and the function has the key. If you use Supabase, it is called an Edge Function. Give your tool this:</p>
${copyBox("Find every API key and secret in this project, also in environment variables that start with VITE_, NEXT_PUBLIC_ or EXPO_PUBLIC_. For each one, tell me whether it is meant to be public. Move every call that needs a secret key to a server function. The function must check that the user is signed in and limit how many calls each user can make per day. Then list the keys I have to replace.")}
<p>The limit matters. Without it, a stranger can still use up your money through your function, even though the key is hidden.</p>
<h2>If a secret key has been in the app or on GitHub</h2>
<ol>
<li>Create a new key and put it on the server.</li>
<li>Turn off the old one. Deleting it from the code is not enough, since it is still in the history and in every app that has been installed.</li>
<li>Look at the usage and the bill for the time it was out.</li>
<li>Release a new version of the app. Old versions stop working in the parts that used the key.</li>
</ol>
<h2>Coming up at Supabase</h2>
<p>Supabase says it will retire the <code>anon</code> and <code>service_role</code> keys, starting in early 2027. If you are about to publish an app, change to the publishable key first. An installed app keeps the key it was built with until the person updates it.</p>`,
    fit: `The <a href="/scan">free check</a> looks through your code for Stripe secret keys, Google keys, OpenAI and Claude keys, AWS keys and .env files. It can warn for a Firebase key too, although that kind may be public. It does not find a Supabase secret key and does not test your database rules. You do not need an account for the check.`,
    sources: [
      ["Supabase: API keys", "https://supabase.com/docs/guides/getting-started/api-keys"],
      ["Stripe: API keys", "https://docs.stripe.com/keys"],
      ["OpenAI: best practices for API key safety", "https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety"],
      ["Google: Gemini API keys", "https://ai.google.dev/gemini-api/docs/api-key"],
      ["Firebase: API keys", "https://firebase.google.com/docs/projects/api-keys"],
    ],
    related: ["/answers/google-sign-in-not-working-in-app", "/answers/connect-claude-or-chatgpt-to-google-play", "/blog/vibe-coding-publish-app"],
  },
  {
    slug: "update-app-after-publishing",
    question: "Do I need a new store version every time I change my app?",
    description: "It depends on how the app was made. Some show your live website, some carry a copy inside. What reaches users at once, what needs an upload, and three things that must match.",
    group: AFTER,
    lead: "Only if the change is in something that lies inside the installed app. A wrapped app that opens your live website, as Base44's does, gets most changes at once. An app that carries its own copy of the pages, as apps from Lovable, Expo and Shippabel do, needs a new upload for every change to the screens.",
    body: `<h2>What reaches people, and when</h2>
${table(["You change", "App that shows your live site", "App with its own copy"], [
  ["Text, colors or a page", "At once", "After a new upload"],
  ["Data in the database", "At once", "At once"],
  ["A function on the server", "At once", "At once"],
  ["The app's name or icon on the phone", "New upload", "New upload"],
  ["A new permission, such as the camera", "New upload", "New upload"],
  ["Text and pictures on the store page", "Change it in Play Console", "Change it in Play Console"],
])}
<p>Not sure which kind you have? Turn on airplane mode, close the app and open it. If your first page appears, the app has its own copy.</p>
<h2>Three things that must match</h2>
<p>Google Play takes the new file as an update only if:</p>
<ol>
<li><strong>The package name is the same.</strong> It looks like com.yourname.yourapp.</li>
<li><strong>The version code is higher</strong> than last time. It is a whole number that users do not see.</li>
<li><strong>It is signed with the same upload key.</strong> If the key is gone, Google can reset it. You do not lose the app.</li>
</ol>
${table(["Message in Play Console", "What it means"], [
  ["Version code has already been used", "Raise the number and build again"],
  ["Signed with the wrong key", "The file was built by another tool or with another key. Use the first one, or ask Google for an upload key reset"],
])}
<h2>How long it takes</h2>
<p>Google publishes most updates as soon as it can, but some get a longer review of <a href="/blog/how-long-does-google-play-review-take">up to seven days or more</a>. After that the phones fetch the update by themselves if the owner has automatic updates on. Others stay on the old version for a long time.</p>
<h2>Do not break the old version</h2>
<p>This is the mistake that hurts most. The database changes for everybody at once, but the app does not. If you delete a column that last month's version reads, it stops working for those who have not updated. Tell your AI tool:</p>
${copyBox("People have older versions of this app installed. Only add to the database, do not rename or remove tables, columns or server functions that older versions use. If something has to go, tell me first and suggest how to do it in two steps.")}`,
    fit: `With Shippabel you change the code in GitHub and press Build again. The version code goes up and the key stays the same. New builds of an app you have paid ${shipPrice} for are part of that price. We do not have a function for downloading the upload key, so if you change tool later, ask Google for a reset.`,
    sources: [
      ["Google: update or unpublish your app", `${PLAY}/9859350`],
      ["Google: Play app signing and upload key reset", `${PLAY}/9842756`],
      ["Lovable: change your app after people install it", "https://docs.lovable.dev/features/mobile-apps"],
      ["Base44: using the app you built on mobile", "https://docs.base44.com/Building-your-app/using-your-app-on-mobile"],
    ],
    related: ["/answers/change-package-name-google-play", "/answers/google-play-target-api-level-36", "/blog/how-long-does-google-play-review-take"],
  },
  {
    slug: "change-package-name-google-play",
    question: "Can I change my app's package name on Google Play?",
    description: "No, not after the first upload. What you can still change, how to pick a good one before you upload, and what it takes to start over with a new app.",
    group: AFTER,
    lead: "No. Once you have uploaded a file to Google Play, the package name of that app is fixed, and the name can never be used for another app, even if you delete it. The name people see in the store is something else, and you can change that whenever you like.",
    body: `<h2>Four names that are easy to mix up</h2>
${table(["Name", "Example", "Can you change it?"], [
  ["Package name", "com.annasbakery.orders", "No"],
  ["Title in the store", "Anna's Bakery: order bread", "Yes, in Play Console"],
  ["Name under the icon", "Anna's Bakery", "Yes, with a new version"],
  ["Developer name", "Anna's Apps", "Yes, in Play Console"],
])}
<p>So if you only want a new name on your app, you do not need to touch the package name. Hardly anyone looks at it. It shows in the web address of the store page, after <code>id=</code>.</p>
<h2>Choose well before the first upload</h2>
<ul>
<li>Use a web address you own, backwards: annasbakery.com becomes com.annasbakery.orders.</li>
<li>No address? Your own name works: com.annaberg.orders.</li>
<li>Leave out the tool's name, the year and words such as test, demo and v2. They will be there for good.</li>
<li>Avoid other companies' names and trademarks.</li>
<li>Start every part with a letter. Use small letters and numbers, no spaces and no hyphens.</li>
</ul>
<h2>Where it is set</h2>
${table(["Your project", "File", "Line"], [
  ["Capacitor", "<code>capacitor.config.json</code> or <code>.ts</code>", "<code>appId</code>"],
  ["Expo", "<code>app.json</code>", "<code>android.package</code>"],
  ["Lovable mobile app", "Ask in the chat", "Before your first upload"],
])}
<p>If the project already has an <code>android</code> folder, the old name is there as well. Ask your AI tool to change it everywhere.</p>
<h2>If the wrong name is already on Google Play</h2>
<p><strong>Only internal testing, few users:</strong> create a new app in Play Console with the right name and upload there. It costs nothing extra. Your testers have to join again, and any 14-day test starts over.</p>
<p><strong>Live, with real users:</strong> leave it. A new app starts with no installs, no reviews and no rating, and nobody is moved over by themselves.</p>
<p><strong>You want to sell the app or move it to a company:</strong> that is something else. Google can transfer an app to another developer account, and then installs, ratings and reviews go with it. The package name stays the same.</p>`,
    fit: `When Shippabel wraps a web app, it makes the package name from your GitHub name and the name of the repository, for example com.appannaberg.apporders. If you want another, change <code>appId</code> in <code>capacitor.config.json</code> on GitHub before the first upload. The <a href="/scan">check</a> is free and shows if a name is missing in an Expo project.`,
    sources: [
      ["Google: create and set up your app", `${PLAY}/9859152`],
      ["Google: set up a test, on fixed package names", `${PLAY}/9845334`],
      ["Android: set the application ID", "https://developer.android.com/build/configure-app-module"],
      ["Google: transfer apps to another account", `${PLAY}/6230247`],
    ],
    related: ["/answers/update-app-after-publishing", "/blog/google-play-testing-tracks-explained", "/answers/google-play-shows-my-name-and-address"],
  },
];
