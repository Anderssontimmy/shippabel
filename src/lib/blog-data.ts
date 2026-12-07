export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  // ISO dates (2026-04-02): search engines read them from the page's structured data
  date: string;
  updated: string;
  // slugs of up to three guides to show at the end, most useful first
  related: string[];
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "publish-google-ai-studio-app-to-google-play",
    title: "How to publish a Google AI Studio app to Google Play",
    excerpt: "An AI Studio web app can be wrapped for Android, but the Gemini key must not travel inside the app. How to check yours and what to change first.",
    category: "Guide",
    readTime: "5 min read",
    date: "2026-12-07",
    updated: "2026-12-07",
    related: ["turn-a-web-app-into-an-android-app", "vibe-coding-publish-app", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> you can download your app as a zip file or sync it to GitHub, and a React app made with Vite can be wrapped as an Android app. The catch is Gemini. If your app uses it, move those calls to a small server first. Otherwise the AI features will not work in the Android app, or your key travels inside it where others can read it.</p>

<h2>How do I get my code out of AI Studio?</h2>

<p>Google's documentation gives two ways: export the code as a zip file, or open the GitHub tab in Settings, connect a repository and sync. Choose GitHub if you want Shippabel to build the app.</p>

<h2>What happens to the Gemini key?</h2>

<p>Inside AI Studio, web apps keep the key on the server side, so it is never part of the code your visitors get. An Android app has no server of its own. And Google says that if you run a downloaded project somewhere else, you have to set GEMINI_API_KEY there yourself.</p>

<p>Some exported projects instead copy the key straight into the screens. We looked at six public AI Studio projects on GitHub in December 2026. All six were React projects built with Vite, and all six had a line in vite.config.ts that copies the Gemini key into the code that runs on the user's device. Six projects is a small sample, but check yours.</p>

<h2>How do I check my project?</h2>

<p>Open the file vite.config.ts and search for GEMINI_API_KEY. If it appears inside a part called "define", the key is copied into your app when it is built.</p>

<h2>How do I fix it?</h2>

<p>Copy this into your AI tool:</p>

<pre><code>Move every call to the Gemini API into a small server that I can host. The app should call that server at its full public address, and the API key must exist only on the server. Remove GEMINI_API_KEY from vite.config.ts and from every file the app ships with. Add a limit so that one person cannot use up my quota.</code></pre>

<p>Put the server online, point the app at its address, and try the AI features before you go on.</p>

<h2>Then publish</h2>

<p>Run the <a href="https://shippabel.com/scan">free check</a>. Shippabel can wrap the app when index.html and package.json are at the top of the project and the build script runs vite build. It then builds a signed app and uploads it to the internal testing track in your Play Console. The check does not test your AI features, so try them there on a real phone.</p>

<p>A new personal developer account has to run a <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test with 12 testers for 14 days</a> before the app can be public.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://aistudio.google.com/docs/aistudio-build-mode" target="_blank" rel="noopener noreferrer">Google AI Studio: Build mode</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "how-long-does-google-play-review-take",
    title: "How long does Google Play app review take? (2026)",
    excerpt: "Plan for up to seven days, and longer in exceptional cases. What Google says, how to see your status, and what to do if your app is rejected.",
    category: "Google Play",
    readTime: "5 min read",
    date: "2026-11-07",
    updated: "2026-11-07",
    related: ["google-play-review-what-they-check", "google-play-12-testers-rule", "google-play-data-safety-form"],
    content: `
<p><strong>The short answer:</strong> plan for up to seven days. Google says that apps and developer accounts that get an extended review can take up to seven days, and longer in exceptional cases. You do not get a fixed time in advance, so do not promise anyone a launch date for the day after you submit.</p>

<h2>What does Google actually say?</h2>

<p>Google's help page says that certain apps may be subject to extended reviews, and that for certain developer accounts Google takes more time to review an app thoroughly. Both can mean review times of up to seven days, or longer in exceptional cases. The page does not list every reason a review takes longer, so you cannot know in advance which group your app falls into.</p>

<h2>Is review the only wait?</h2>

<p>No. For a first app on a new personal developer account there are three waits, one after the other:</p>

<ol>
<li>The closed test: at least 12 testers for 14 days. <a href="https://shippabel.com/blog/google-play-12-testers-rule">The 12-tester rule</a> explains how it works.</li>
<li>Google's answer to your request for production access.</li>
<li>The review of your app before it goes public.</li>
</ol>

<p>Plan on about three weeks in total. Most of that is the closed test, which you control, so starting it early is the best way to save time.</p>

<h2>How do I see where my app is?</h2>

<p>In Play Console, your app's latest publishing status shows under its name and package name when you select the app. The Publishing overview page lists changes that have not been sent for review yet. Google notes that your changes are not sent for review automatically, so check that page if nothing seems to be happening. Statuses you may see include In review, Update rejected and App rejected.</p>

<h2>Can I choose when it goes live?</h2>

<p>Yes. With managed publishing, once Google has approved your changes you control exactly when they go live. Google explains how to turn it on in the Play Console Help.</p>

<h2>What if my app is rejected?</h2>

<p>For an update, Google says you can fix the issue and resubmit, or submit an appeal. The status App rejected applies to an app you are publishing for the first time, while it is still a draft. You cannot publish until the errors are fixed. <a href="https://shippabel.com/blog/google-play-review-what-they-check">What Google checks during Play review</a> lists the common reasons, so you can avoid them.</p>

<h2>How do I avoid delays?</h2>

<ul>
<li>Fill in your store page, your privacy policy and the <a href="https://shippabel.com/blog/google-play-data-safety-form">Data safety form</a> before you submit.</li>
<li>Fix every error Play Console shows. Google says you cannot publish your app until errors have been resolved.</li>
<li>Run a free check first, so the usual reasons for rejection are fixed before Google sees your app.</li>
</ul>

<h2>Where does Shippabel fit in?</h2>

<p>Shippabel tracks your review status and explains a rejection in plain language. Google decides when your app goes live, and no tool can speed that up.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859751" target="_blank" rel="noopener noreferrer">Google Play Console Help: publish your app</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "apk-vs-aab-google-play",
    title: "APK vs AAB: which file does Google Play want?",
    excerpt: "Google Play requires an Android App Bundle (AAB) for new apps. What AAB and APK files are, which one you need, and how to get one.",
    category: "Google Play",
    readTime: "4 min read",
    date: "2026-11-07",
    updated: "2026-11-07",
    related: ["turn-a-web-app-into-an-android-app", "google-play-testing-tracks-explained", "google-play-developer-account-setup"],
    content: `
<p><strong>The short answer:</strong> Google Play wants an Android App Bundle (AAB) for new apps. An APK is a file you can install straight onto a phone, which is handy for trying your app yourself, but it is not what you upload to Google Play. Google has required app bundles for new apps since August 2021.</p>

<h2>What is an AAB?</h2>

<p>An Android App Bundle is a publishing format. It holds all of your app's code and resources, and Google Play uses it to build the files each phone needs. People download less, and you do not have to build a separate version for every kind of phone. The file ends in .aab.</p>

<h2>What is an APK?</h2>

<p>An APK is a finished Android app in a single file, ending in .apk. You can copy one to a phone and install it without Google Play, so it is a quick way to try your app on your own phone or to hand a test copy to a friend. Before Google required bundles, an APK was also what developers uploaded to the store.</p>

<h2>AAB and APK side by side</h2>

<table>
<thead>
<tr><td></td><th>AAB</th><th>APK</th></tr>
</thead>
<tbody>
<tr><td>The file ends in</td><td>.aab</td><td>.apk</td></tr>
<tr><td>Upload to Google Play for a new app</td><td>Yes, required</td><td>No</td></tr>
<tr><td>Install straight on your phone</td><td>Not directly, Google Play prepares the files</td><td>Yes</td></tr>
<tr><td>Who builds the files for each phone</td><td>Google Play</td><td>You</td></tr>
<tr><td>Good for</td><td>Releasing in Google Play</td><td>Trying the app yourself</td></tr>
</tbody>
</table>

<h2>Which one do you need?</h2>

<p>If you want your app on Google Play, you need an AAB. If you only want to try the app on a phone, an APK is quicker. You may want both: an APK to test with and an AAB to publish.</p>

<h2>Does the file have to be signed?</h2>

<p>Yes. Android apps are signed, which shows that the app really comes from you, and Google's guidance is to build a signed bundle and upload it. After you upload, Google Play generates the final APKs from the bundle and signs them for each phone.</p>

<h2>How do I get an AAB?</h2>

<ul>
<li><strong>Android Studio.</strong> Google's developer tool can build a signed bundle. You install it on your computer and create a signing key.</li>
<li><strong>The command line.</strong> The same build, run from a terminal. This suits people who already work in one.</li>
<li><strong>A cloud build.</strong> A service builds the bundle for you, so you need no developer tools. Shippabel does this: it builds a signed AAB in the cloud, usually in 10 to 20 minutes, and uploads it to your app's internal testing track in your own Play Console.</li>
</ul>

<p>Make sure it is a release build and not a debug build. A debug build is made for testing while you develop, and it is not meant to be published.</p>

<h2>What if my tool gave me an APK?</h2>

<p>Some tools and online builders hand you an APK. It installs on your phone, so it is useful for a first look, but for Google Play you need to produce an AAB from the same project. <a href="https://shippabel.com/blog/turn-a-web-app-into-an-android-app">How to turn a web app into an Android app</a> explains the options.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://developer.android.com/guide/app-bundle" target="_blank" rel="noopener noreferrer">Android Developers: about Android App Bundles</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "google-play-testing-tracks-explained",
    title: "Internal, closed and open testing on Google Play, explained",
    excerpt: "Google Play has three test tracks: internal, closed and open. Who can join each, how many testers, and which one a new app should start with.",
    category: "Google Play",
    readTime: "5 min read",
    date: "2026-11-07",
    updated: "2026-11-07",
    related: ["google-play-12-testers-rule", "apk-vs-aab-google-play", "how-long-does-google-play-review-take"],
    content: `
<p><strong>The short answer:</strong> Google Play has three test tracks you can use before you release to everyone: internal testing for up to 100 people you add by email, closed testing for people you invite, and open testing that anyone can join. Start with internal testing to check that your app installs. New personal developer accounts must also run a closed test before they can release publicly.</p>

<h2>The three tracks side by side</h2>

<table>
<thead>
<tr><th>Track</th><th>Who can join</th><th>How many testers</th></tr>
</thead>
<tbody>
<tr><td>Internal</td><td>People you add by email address. They cannot find the app on Google Play, they need your link.</td><td>Up to 100</td></tr>
<tr><td>Closed</td><td>People you invite with an email list, a Google Group or an organization. They need your opt-in link.</td><td>Email lists of up to 2,000 each, up to 50 lists per track. Google Groups have no limit.</td></tr>
<tr><td>Open</td><td>Anyone. The app can be found on Google Play.</td><td>Unlimited, or a limit you set of at least 1,000.</td></tr>
</tbody>
</table>

<h2>Internal testing</h2>

<p>This is the quickest way to see your app on a real phone. You add up to 100 testers by email address, and they install the app from a link you send them. Google notes that internal tests might not be subject to the standard policy or security reviews. Treat that as a reason to use internal testing as a first check, not as a way around the review that comes before a public release.</p>

<h2>Closed testing</h2>

<p>A closed test is for a group you choose. You manage testers with email lists or Google Groups, or you choose an organization. Each tester has to open your opt-in link and accept, and if you use a Google Group they must join the group first. After you publish a test for the first time, the link can take several hours to start working.</p>

<p>This is the track for the testing requirement on new personal developer accounts: at least 12 testers for 14 days. <a href="https://shippabel.com/blog/google-play-12-testers-rule">The 12-tester rule</a> explains how to get through it.</p>

<h2>Open testing</h2>

<p>An open test is visible on Google Play, and anyone with the link can join, so it works like a public preview. You can leave the number of testers unlimited or set a limit of at least 1,000. Check that your app and your store page are ready for visitors before you open one.</p>

<h2>Can testers leave reviews?</h2>

<p>Not public ones. Google says testers cannot leave public reviews on Google Play for test versions, so give them another way to send feedback, such as an email address or a short form.</p>

<h2>Which track should you start with?</h2>

<ol>
<li>Upload your first build to internal testing and install it on a real phone.</li>
<li>If your account is a new personal account, run the closed test with at least 12 testers for 14 days.</li>
<li>Use open testing only if you want a public trial. It is optional.</li>
<li>Release to production. New personal accounts apply for production access first.</li>
</ol>

<p>Google's help page says you must test your app before you release it to production.</p>

<h2>Where does Shippabel fit in?</h2>

<p>Shippabel builds your app and uploads it to the internal testing track in your own Play Console, so you can install it on a phone without any developer tools. You run the closed test yourself, because the testers have to be real people you invite.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9845334" target="_blank" rel="noopener noreferrer">Google Play Console Help: set up an open, closed, or internal test</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "google-play-data-safety-form",
    title: "Google Play Data safety form: how to fill it in",
    excerpt: "Apps on Google Play need a Data safety form and a privacy policy. What the form asks, where to find it, and how to answer it for an AI-built app.",
    category: "Google Play",
    readTime: "6 min read",
    date: "2026-11-07",
    updated: "2026-11-07",
    related: ["app-privacy-policy-guide", "google-play-review-what-they-check", "how-long-does-google-play-review-take"],
    content: `
<p><strong>The short answer:</strong> if your app is published on Google Play, you must fill in the Data safety form in Play Console. It tells people what data your app collects, whether you share it, how it is protected and whether users can ask you to delete it. You also need a privacy policy, and what it says must match your answers.</p>

<h2>What does the form ask?</h2>

<p>Google's form asks about four things:</p>

<ul>
<li><strong>What you collect.</strong> Google defines collecting as sending data from your app off the user's device.</li>
<li><strong>What you share.</strong> Sharing means passing the data your app collected to a third party.</li>
<li><strong>How it is protected.</strong> For example, whether the data is encrypted when it is sent.</li>
<li><strong>Whether people can ask for deletion.</strong> Does your app give users a way to ask you to delete their data?</li>
</ul>

<p>For each kind of data you collect, you pick from Google's categories: location, personal info, financial info, health and fitness, messages, photos and videos, audio files, files and docs, calendar, contacts, app activity, web browsing, app info and performance, and device or other IDs.</p>

<h2>Where do I find it?</h2>

<p>Open Play Console, go to the App content page, find Data safety and select Start. Add your privacy policy first, because Google requires one to complete the form.</p>

<h2>What if my app collects nothing?</h2>

<p>You still complete the form and give a link to your privacy policy. The form and the policy can then say that no user data is collected or shared.</p>

<h2>Does code from other companies count?</h2>

<p>Yes. Google says the form covers data collected and handled through any third-party libraries or SDKs in your app, and that it is your responsibility to make sure such code follows the Play policies. If you added a login service, analytics or crash reporting, what they collect belongs in your answers.</p>

<h2>What counts in an AI-built app?</h2>

<p>These are examples to help you think, not advice for your app. Only you know what your app does.</p>

<ul>
<li>If people sign in with an email address, you collect that email address, which belongs under personal info.</li>
<li>If your app saves anything to an online database, that data leaves the device, so it counts as collected.</li>
<li>If you added analytics or crash reporting, check what that service collects and include it.</li>
<li>If your app works fully on the device and never sends data anywhere, you may be able to say it collects nothing.</li>
</ul>

<h2>Keep it accurate</h2>

<p>Google says you alone are responsible for complete and accurate declarations, and that your answers must stay accurate and complete at all times. Apps that do not become compliant are subject to policy enforcement, such as blocked updates or removal from Google Play. When you add a feature that collects something new, update the form and your privacy policy.</p>

<h2>Which apps do not need the form?</h2>

<p>Google says system services and private apps do not need to complete it. An ordinary public app does.</p>

<h2>Where does Shippabel fit in?</h2>

<p>The free check looks for a privacy policy, and Shippabel can write one for you and host it at a public address you can link to. You answer the Data safety form yourself in Play Console, because only you know what your app does with data. Our guide to <a href="https://shippabel.com/blog/app-privacy-policy-guide">writing a privacy policy</a> covers the policy side.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/10787469" target="_blank" rel="noopener noreferrer">Google Play Console Help: provide information for Google Play's Data safety section</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "pwa-or-google-play-app",
    title: "Do you need Google Play? A web app, a PWA or a store app",
    excerpt: "You do not need Google Play to share a web app. When a link or a PWA is enough, when you need a store listing, and how to get from one to the other.",
    category: "Beginner",
    readTime: "5 min read",
    date: "2026-11-07",
    updated: "2026-11-07",
    related: ["turn-a-web-app-into-an-android-app", "how-much-does-it-cost-to-publish-an-app", "vibe-coding-publish-app"],
    content: `
<p><strong>The short answer:</strong> you do not need Google Play to share a web app. If people can open it from a link, or add it to their phone's home screen, that may be enough. You need a store listing when you want people to find and install your app from Google Play.</p>

<h2>What is a PWA?</h2>

<p>A PWA (progressive web app) is a website that can be added to a phone's home screen and opened like an app. It is still your web app, so when you update the site, everyone gets the update. People open your link in their browser and choose to add it to their home screen.</p>

<h2>A link or a store listing: which fits you?</h2>

<table>
<thead>
<tr><th>You want</th><th>A link or PWA</th><th>A store listing</th></tr>
</thead>
<tbody>
<tr><td>To share the app with a few people</td><td>Enough</td><td>More work than needed</td></tr>
<tr><td>To try your idea before spending money</td><td>Enough, there is no store fee</td><td>Costs a one-time $25 Google fee</td></tr>
<tr><td>People to find the app by searching Google Play</td><td>Not possible</td><td>Yes, once it is published</td></tr>
<tr><td>People to install the app from Google Play</td><td>Not possible</td><td>Yes</td></tr>
</tbody>
</table>

<h2>When a link is enough</h2>

<p>A link is enough for a prototype, a tool for your team or club, or an idea you are still testing. There is no store fee and no store review, and you can change the app whenever you like.</p>

<h2>When you need the store</h2>

<p>You need Google Play when you want to be listed there, or when you want people to get the app the way they get other apps. To get there, your web app has to be packaged as an Android app and uploaded as an app bundle. <a href="https://shippabel.com/blog/turn-a-web-app-into-an-android-app">How to turn a web app into an Android app</a> explains the options, and <a href="https://shippabel.com/blog/apk-vs-aab-google-play">APK vs AAB</a> explains the file you upload.</p>

<h2>How does a web app run inside an Android app?</h2>

<p>One way is a Trusted Web Activity, which lets an Android app open your web app using Chrome. Google says the app and the website must come from the same developer, which Android checks with Digital Asset Links, and that it needs Chrome 72 or newer on the phone. The Android app cannot read the web content directly, for example cookies and local storage.</p>

<h2>What else comes with the store?</h2>

<p>A Google Play developer account ($25, paid once, see <a href="https://shippabel.com/blog/how-much-does-it-cost-to-publish-an-app">what publishing costs</a>), a store page, a privacy policy and a <a href="https://shippabel.com/blog/google-play-data-safety-form">Data safety form</a>. If your account is a new personal account, Google also requires a closed test with at least 12 testers for 14 days: see <a href="https://shippabel.com/blog/google-play-12-testers-rule">the 12-tester rule</a>.</p>

<h2>Where does Shippabel fit in?</h2>

<p>Shippabel is for the second case. If a link is all you need, you do not need us. If you want a Google Play listing, the free check shows what your app still needs, and Shippabel can build the Android app, write the store page and upload the app to Google Play. Automatic conversion works for Vite web apps today.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://developer.chrome.com/docs/android/trusted-web-activity/" target="_blank" rel="noopener noreferrer">Chrome for Developers: Trusted Web Activities</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/6112435" target="_blank" rel="noopener noreferrer">Google Play Console Help: get started with Play Console</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "google-play-12-testers-rule",
    title: "Google Play's 12-tester rule: what it is and how to pass it",
    excerpt: "New personal Google Play accounts must run a closed test with at least 12 testers for 14 days before going public. What it means and how to get through it.",
    category: "Google Play",
    readTime: "6 min read",
    date: "2026-11-02",
    updated: "2026-11-02",
    related: ["google-play-testing-tracks-explained", "how-long-does-google-play-review-take", "google-play-developer-account-setup"],
    content: `
<p><strong>The short answer:</strong> if you created a personal Google Play developer account after November 2023, Google makes you run a closed test with at least 12 testers for 14 days before you can apply to release your app to everyone. Until then, only the people you invite can install it.</p>

<p>This catches many first-time publishers by surprise. You finish your app, pay the $25 fee, upload the build, and then find that releasing to production is locked. This guide explains why, and how to get through it without losing weeks.</p>

<h2>Who has to do the 12-tester test?</h2>

<p>The rule applies to personal (individual) developer accounts created after November 2023. Older personal accounts and organization accounts are not asked to do it. You can see whether it applies to you in Play Console: the dashboard lists the steps you must finish before you can release to production, and the testing step is on that list if it applies to you.</p>

<p>Google can change the rule at any time, so read <a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google's own help page</a> before you plan around it.</p>

<h2>What is a closed test?</h2>

<p>A closed test is a version of your app that only the people you invite can install. You add their email addresses (or a Google Group) in Play Console, then send them a link. Each person has to accept the invitation, which Google calls opting in, and then install the app from Google Play.</p>

<h2>How do I run the test, step by step?</h2>

<ol>
<li>Build your app as an Android App Bundle (AAB) and upload it to a closed testing track in Play Console.</li>
<li>Add your testers. Invite more than 12, for example 15 to 20, because some people never opt in and some drop out.</li>
<li>Send each tester the opt-in link and ask them to install the app.</li>
<li>Keep at least 12 testers opted in for 14 days in a row.</li>
<li>After 14 days, apply for production access from the Play Console dashboard. Google asks about your test and what you learned from it.</li>
<li>Wait for Google's answer. When production access is granted, you can release your app to everyone.</li>
</ol>

<h2>Who can be a tester?</h2>

<p>Anyone with a Google account and an Android phone: friends, family, colleagues, classmates, or people from a community you belong to. Ask them to open the app once or twice during the 14 days. Real use gives you real feedback, and Google asks what you learned.</p>

<p>Do not pay a service to supply fake testers. The test is meant to show that real people used the app, and testing that is not real will not help you answer Google's questions.</p>

<h2>How long does it all take?</h2>

<p>Plan on about three weeks from your first upload to a public release: a few days to find testers, 14 days of testing, and then Google's review of your application. The exact time depends on how fast you find testers and how long Google takes to answer.</p>

<h2>What goes wrong most often?</h2>

<ul>
<li><strong>Too few testers opt in.</strong> Inviting people is not enough. They must accept the invitation and install the app.</li>
<li><strong>Testers drop out.</strong> If your count falls below 12, you may have to keep testing for longer. Start with a few extra.</li>
<li><strong>The app crashes on install.</strong> Try it on a real phone first, so your testers do not give up on day one.</li>
<li><strong>You forget to apply.</strong> Production access is not automatic. You have to apply when the 14 days are over.</li>
</ul>

<h2>Can I skip the test?</h2>

<p>An organization account is not asked to run this test. But an organization account needs a registered business and a D-U-N-S number, and setting one up can take weeks, so it is not a quick way around the rule. For most people with a first app, running the closed test is the simpler path.</p>

<h2>Where does Shippabel fit in?</h2>

<p>Shippabel checks your app, fixes what Google would reject, writes your store page, and builds and uploads your app to Google Play's internal testing track. The closed test with 12 testers is a step you run in your own Play Console, because the testers have to be real people you invite. Start it as early as you can, because the 14 days are the longest wait in the whole process.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "how-much-does-it-cost-to-publish-an-app",
    title: "How much does it cost to publish an app? (2026)",
    excerpt: "Google Play costs $25 once and the App Store $99 a year. The full list of what you pay, what is free, and what to budget for. Updated November 2026.",
    category: "Costs",
    readTime: "5 min read",
    date: "2026-11-02",
    updated: "2026-11-02",
    related: ["google-play-developer-account-setup", "google-play-12-testers-rule", "vibe-coding-publish-app"],
    content: `
<p><strong>The short answer:</strong> a Google Play developer account costs $25, paid once. An Apple Developer Program membership costs $99 a year. Publishing to both stores in your first year costs $124 in store fees. After that, neither store charges you per app, and your account covers as many apps as you like.</p>

<h2>The two fees side by side</h2>

<table>
<thead>
<tr><td></td><th>Google Play</th><th>Apple App Store</th></tr>
</thead>
<tbody>
<tr><td>Account fee</td><td>$25</td><td>$99</td></tr>
<tr><td>How often you pay</td><td>Once</td><td>Every year</td></tr>
<tr><td>Number of apps</td><td>As many as you like</td><td>As many as you like</td></tr>
<tr><td>Free apps allowed</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Computer needed to build</td><td>Any computer, or a cloud build</td><td>A Mac for Apple's official tools, or a cloud build</td></tr>
</tbody>
</table>

<p>If your Apple membership runs out, your apps can be removed from the App Store until you renew. Google's fee does not renew.</p>

<h2>What else might you pay for?</h2>

<ul>
<li><strong>Your AI tool.</strong> You already pay for it, and it is not part of publishing.</li>
<li><strong>A backend.</strong> If your app stores data online, for example logins or a database, the hosting can cost money. Many services have a free plan to start with.</li>
<li><strong>A domain name.</strong> Useful for a website or a privacy policy page. It usually costs a few dollars a year.</li>
<li><strong>Help with publishing.</strong> Freelancers, agencies and tools all charge different amounts. When you compare, check what is included: the build, the signing, the store page, and help when a store rejects your app. Also ask whether you keep ownership of your own store account.</li>
</ul>

<h2>What about the share the stores take from sales?</h2>

<p>If you sell a paid app, a subscription or in-app purchases, Google and Apple keep a share of each sale. For small developers it is usually 15 percent, and 30 percent above a yearly revenue limit. A free app with no purchases pays nothing. The rules change from time to time, so check both stores' current terms before you set prices.</p>

<h2>How much does Shippabel cost?</h2>

<p>The check is free. Publishing one app to Google Play with Shippabel costs $99, paid once, and $179 covers unlimited apps. The $25 Google fee and Apple's $99 yearly fee are paid to the stores, not to us.</p>

<h2>What does a first launch cost in total?</h2>

<p>For a first Android app that is $25 for the Google account plus $99 for Shippabel, so $124. If you add the App Store later, add Apple's $99 a year.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/6112435" target="_blank" rel="noopener noreferrer">Google Play Console Help: get started with Play Console</a></li>
<li><a href="https://developer.apple.com/programs/" target="_blank" rel="noopener noreferrer">Apple Developer Program</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "google-play-developer-account-setup",
    title: "How to create a Google Play developer account in 2026",
    excerpt: "Step by step: sign up for Play Console, pay the $25 fee, verify your identity, and choose between a personal and an organization account.",
    category: "Google Play",
    readTime: "5 min read",
    date: "2026-11-02",
    updated: "2026-11-02",
    related: ["google-play-12-testers-rule", "how-much-does-it-cost-to-publish-an-app", "app-privacy-policy-guide"],
    content: `
<p><strong>The short answer:</strong> open Google Play Console, sign in with a Google account, choose an account type, pay the $25 registration fee, and verify your identity. Approval can take a few days, so do it before your app is finished.</p>

<h2>What you need before you start</h2>

<ul>
<li>A Google account you will keep for years. Do not use one that belongs to an employer or one you might lose.</li>
<li>A government-issued ID.</li>
<li>A payment card for the $25 fee.</li>
<li>A phone number and an email address you can reach, so Google can verify them.</li>
<li>For an organization account: a registered business and a D-U-N-S number.</li>
</ul>

<h2>Personal or organization account?</h2>

<p><strong>Personal</strong> is for one person with their own app. It is the fastest to set up. If you create it after November 2023, Google asks you to run a closed test with 12 testers for 14 days before your first public release. <a href="https://shippabel.com/blog/google-play-12-testers-rule">Here is how that rule works</a>.</p>

<p><strong>Organization</strong> is for a registered business. It needs a D-U-N-S number and takes longer to set up. It is not asked to run the 12-tester test. Choose it only if you really do publish for a business.</p>

<p>Google may show your developer name and some contact details on your store page. Check what will be shown before you choose.</p>

<h2>How do I sign up, step by step?</h2>

<ol>
<li>Open Play Console at play.google.com/console and sign in with your Google account.</li>
<li>Choose personal or organization.</li>
<li>Enter your details: name, address and contact information. Use your real legal details, because they have to match your ID.</li>
<li>Pay the $25 fee. You pay it once.</li>
<li>Verify your identity as Google asks, with your ID and your phone number and email.</li>
<li>Wait for approval. Google tells you by email. It can take from a few hours to several days.</li>
<li>Create your first app in Play Console.</li>
</ol>

<h2>What comes after the account?</h2>

<p>Before your app can go public you need a store page, screenshots, a privacy policy, a content rating, and a build uploaded as an Android App Bundle. These guides cover each part:</p>

<ul>
<li><a href="https://shippabel.com/blog/google-play-screenshots-guide">Google Play screenshots</a></li>
<li><a href="https://shippabel.com/blog/app-privacy-policy-guide">Privacy policy for your app</a></li>
<li><a href="https://shippabel.com/blog/google-play-review-what-they-check">What Google checks in review</a></li>
</ul>

<h2>Mistakes to avoid</h2>

<ul>
<li><strong>Using the wrong Google account.</strong> Moving an app between accounts later is hard.</li>
<li><strong>Details that do not match your ID.</strong> Verification fails and you lose days.</li>
<li><strong>Signing up last.</strong> Verification and the testing rule take time, so sign up while you finish the app.</li>
</ul>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/6112435" target="_blank" rel="noopener noreferrer">Google Play Console Help: get started with Play Console</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "turn-a-web-app-into-an-android-app",
    title: "How to turn a web app into an Android app",
    excerpt: "Four ways to put a web app on Google Play: wrap it, use a trusted web activity, rebuild it, or hire help. What each costs you and what Google expects.",
    category: "Guide",
    readTime: "7 min read",
    date: "2026-11-02",
    updated: "2026-11-02",
    related: ["apk-vs-aab-google-play", "pwa-or-google-play-app", "publish-lovable-app"],
    content: `
<p><strong>The short answer:</strong> the fastest way to turn a web app into an Android app is to wrap it. Your web app is packaged inside a small native app that shows it full screen, and the result is an Android App Bundle (AAB), the file format Google Play requires for new apps. Wrapping works well when your web app already looks and works well on a phone.</p>

<h2>Option 1: wrap it</h2>

<p>A wrapper such as Capacitor puts your built web app inside a native shell. Your code stays almost the same. You get a real Android project, you can add phone features like the camera or notifications with plugins, and you upload the AAB to Google Play.</p>

<p><strong>Best for:</strong> web apps made with AI tools that already run well in a phone browser. Shippabel uses this option for Vite web apps: it adds the Capacitor setup and builds the AAB for you.</p>

<h2>Option 2: a trusted web activity</h2>

<p>A trusted web activity shows your website in full-screen Chrome inside an Android app. Your site has to be a progressive web app (PWA), and you prove you own it by putting a verification file on your domain. Tools such as Bubblewrap and PWABuilder generate the Android project.</p>

<p><strong>Best for:</strong> websites that are already well-made PWAs on a domain you control. The app depends on your website being online.</p>

<h2>Option 3: rebuild it as a native app</h2>

<p>You can rewrite the app in React Native, Flutter or Kotlin. It is the most work. In return you get the best speed and full access to the phone. It makes sense when the app is a serious product and not a first version.</p>

<h2>Option 4: pay someone to do it</h2>

<p>Agencies, freelancers and services will do the packaging and publishing for you. When you compare, check what is included: the build, the signing, the store page, and help when Google rejects the app. Ask whether you keep ownership of your Google Play account and your signing keys.</p>

<h2>Will Google Play accept a wrapped web app?</h2>

<p>Yes, if it is a real app. Google expects an app to offer more than a link to a website. An app that only shows a website you do not own, or that is a thin shell with nothing useful of its own, can be rejected. Apple has a similar rule for the App Store, called minimum functionality.</p>

<p>Make your app feel like an app:</p>

<ul>
<li>It fits a phone screen and works with touch.</li>
<li>The back button does what people expect.</li>
<li>It shows something helpful when the connection drops.</li>
<li>It has a real purpose beyond a landing page.</li>
</ul>

<h2>What your web app needs first</h2>

<ul>
<li>It is built into plain files that can run without a server.</li>
<li>If it uses a backend, the backend is online at its own public address. An app cannot include your server.</li>
<li>It has an icon and a name.</li>
<li>It has a privacy policy at a public web address.</li>
</ul>

<h2>How does Shippabel handle it?</h2>

<p>Paste your GitHub link and the free check tells you whether your app can be wrapped as it is. For Vite web apps, Shippabel adds the Capacitor setup, fixes what Google would reject and builds the AAB. Next.js and Nuxt apps need a static export and a Capacitor setup first. <a href="https://shippabel.com/blog/publish-v0-app-to-google-play">This guide shows how for a v0 app</a>.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://developer.android.com/guide/app-bundle" target="_blank" rel="noopener noreferrer">Android Developers: Android App Bundle</a></li>
<li><a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank" rel="noopener noreferrer">Apple: App Store Review Guidelines</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-v0-app-to-google-play",
    title: "How to publish a v0 app to Google Play",
    excerpt: "v0 builds Next.js apps. How to prepare one for Google Play: a static export, a Capacitor setup, a free check, and the steps after.",
    category: "Guide",
    readTime: "6 min read",
    date: "2026-11-02",
    updated: "2026-12-07",
    related: ["turn-a-web-app-into-an-android-app", "publish-lovable-app", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> v0 by Vercel creates Next.js projects, and Google Play needs an Android app, so you need two changes first. Turn your project into a static export, and add a Capacitor setup that packages it as an Android app. You can ask your AI tool to do both. Then run the free Shippabel check and continue from there.</p>

<h2>Why does a v0 app need extra steps?</h2>

<p>Many AI tools create apps with Vite, which Shippabel can wrap as an Android app automatically. v0 creates Next.js projects. A Next.js project can run code on a server, and an Android app has no server. So anything that needs a server has to move online on its own or be removed, and the rest has to be exported as plain files.</p>

<h2>Step 1: put your project on GitHub</h2>

<p>In v0, open the project menu, then Settings, then GitHub. Select Connect, choose where the repository should live, name it and select Create Repository. v0 makes a private repository and sends your code there. The free check also accepts a zip file, but building your app needs GitHub.</p>

<h2>Step 2: make it a static export</h2>

<p>Copy this into v0 or the AI tool you use:</p>

<pre><code>Change this Next.js project so it works as a static export. Set output to "export" in next.config, remove or replace anything that needs a server (API routes, server actions and middleware), set images to unoptimized, and run the build to check that it works. If a page needs data from a server, make it fetch the data from a hosted API instead.</code></pre>

<p>What usually breaks is code that reads a database directly, sign-in handled by server code, and API routes. These have to move to a hosted service. Your AI tool can help you choose one.</p>

<h2>Step 3: add Capacitor</h2>

<p>Capacitor is the tool that packages your web app as an Android app. Copy this:</p>

<pre><code>Add Capacitor to this project for Android. Install @capacitor/core, @capacitor/cli and @capacitor/android, and create a capacitor.config.json with an appId like com.yourname.yourapp, an appName, and webDir set to "out". Do not change anything else.</code></pre>

<h2>Step 4: run the free check</h2>

<p>Paste your GitHub link into the Shippabel check. It tells you in plain words what is in the way and how to fix it.</p>

<h2>Step 5: set up your developer account</h2>

<p>You need a Google Play developer account, which costs $25 once. <a href="https://shippabel.com/blog/google-play-developer-account-setup">This guide walks through the sign-up</a>. If the account is new and personal, plan for <a href="https://shippabel.com/blog/google-play-12-testers-rule">Google's 12-tester rule</a> as well, which adds about two weeks.</p>

<h2>Step 6: store page, build and publish</h2>

<p>After the check, Shippabel fixes what it can, writes your store page, frames your screenshots, builds your app and uploads it to the internal testing track in your Play Console.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://nextjs.org/docs/app/guides/static-exports" target="_blank" rel="noopener noreferrer">Next.js: static exports</a></li>
<li><a href="https://capacitorjs.com/docs/getting-started" target="_blank" rel="noopener noreferrer">Capacitor: getting started</a></li>
<li><a href="https://v0.app/docs/github" target="_blank" rel="noopener noreferrer">v0 Documentation: GitHub</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-replit-app-to-google-play",
    title: "How to publish a Replit app to Google Play",
    excerpt: "Replit apps often include a server. How to tell what you have, what an Android app can and cannot contain, and how to get it to Google Play.",
    category: "Guide",
    readTime: "6 min read",
    date: "2026-11-02",
    updated: "2026-12-07",
    related: ["turn-a-web-app-into-an-android-app", "publish-chatgpt-built-app", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> an Android app can only contain your front end, the screens people see. If your Replit app also has a server or a database, that part has to run online on its own, and your app has to talk to it. Find out what your Replit app is made of, fix it if needed, then run the free check.</p>

<h2>What is in your Replit app?</h2>

<ul>
<li><strong>A front end only,</strong> for example React built with Vite. Shippabel can wrap it when index.html and package.json are at the top of the project and the build script runs vite build.</li>
<li><strong>A front end and a server in the same project,</strong> for example with Express or Flask. The server has to be deployed online. The app then calls the server's public address. A localhost address or a relative link will not work inside an Android app.</li>
<li><strong>Pages created by the server,</strong> such as templates. There is no separate front end to package. Ask your AI tool to split the front end out first.</li>
</ul>

<h2>Why a Replit project often cannot be wrapped as it is</h2>

<p>We looked at four public Replit projects on GitHub in December 2026. All four kept the web page in a folder called client, next to the server, so none of them could be wrapped as they were. Four is a small sample, but check where your index.html is. If it is in a folder, copy this into your AI tool:</p>

<pre><code>Make the front end its own Vite project in a new repository, with index.html and package.json at the top and a build script that runs vite build. Leave the server in this project.</code></pre>

<h2>Step 1: deploy the server part</h2>

<p>Deploy it with Replit's deployment feature or another host, so it has a public web address that stays online.</p>

<h2>Step 2: point your app at that address</h2>

<p>Copy this into your AI tool, and replace the address with your own:</p>

<pre><code>Change this project so the front end calls my server at https://my-server.example.com instead of a relative or localhost address. Put the address in one setting and keep everything else the same.</code></pre>

<h2>Step 3: connect your project to GitHub</h2>

<p>In Replit, open Tools, then Git. Connect GitHub, commit your files and push. The free check also accepts a zip file, but building your app needs GitHub.</p>

<h2>Step 4: run the free check</h2>

<p>Paste your GitHub link into the Shippabel check. It lists in plain words what is in the way.</p>

<h2>Problems people run into</h2>

<ul>
<li><strong>The app cannot reach the server.</strong> Look for addresses that only work inside Replit.</li>
<li><strong>Sign-in works in the browser but not in the app.</strong> Sign-in that relies on cookies from your own site can behave differently inside an app. Ask your AI tool to test it in an Android build.</li>
<li><strong>Secrets in the code.</strong> Passwords and API keys must not sit in files that ship with your app. The Shippabel check looks for exposed keys.</li>
</ul>

<h2>What comes next</h2>

<p>You need a Google Play developer account, which costs $25 once. <a href="https://shippabel.com/blog/google-play-developer-account-setup">Here is how to create one</a>. If it is a new personal account, <a href="https://shippabel.com/blog/google-play-12-testers-rule">Google's 12-tester rule</a> applies before your first public release.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://docs.replit.com/features/workspace-tools/git-interface" target="_blank" rel="noopener noreferrer">Replit Documentation: Git</a></li>
<li><a href="https://capacitorjs.com/docs/getting-started" target="_blank" rel="noopener noreferrer">Capacitor: getting started</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-cursor-app-to-google-play",
    title: "How to publish your Cursor app to Google Play (2026 guide)",
    excerpt: "Cursor can build many kinds of app. Find out which kind you have, what it needs before Google Play takes it, and what happens after the upload.",
    category: "Guide",
    readTime: "5 min read",
    date: "2026-05-31",
    updated: "2026-12-07",
    related: ["publish-claude-code-app", "google-play-12-testers-rule", "google-play-review-what-they-check"],
    content: `
<p><strong>The short answer:</strong> it depends on what Cursor built for you. A web app made with Vite, or a mobile app made with Expo or Capacitor, can go to Google Play with Shippabel. A Next.js app needs one change first. Find out which kind you have, then run the free check.</p>

<h2>Which kind of app did Cursor make?</h2>

<p>Cursor is a code editor, so it builds whatever you ask for. Copy this into Cursor to find out what you have:</p>

<pre><code>Without changing any files, tell me what kind of project this is: a Vite web app, Next.js, Expo, Capacitor or something else. Say whether index.html and package.json are at the top of the project, and what the build script in package.json runs. Then list any passwords or secret API keys that end up in the code people download.</code></pre>

<ul>
<li><strong>A Vite web app,</strong> with index.html at the top and a build script that runs vite build: Shippabel wraps it as an Android app.</li>
<li><strong>Expo or Capacitor:</strong> it is already a mobile app and is built as it is. For Expo you also connect your Expo account.</li>
<li><strong>Next.js or Nuxt:</strong> make it a static export first. The <a href="https://shippabel.com/blog/publish-v0-app-to-google-play">v0 guide</a> has the instructions for Next.js.</li>
<li><strong>Something else,</strong> for example pages made by a server: it cannot be packaged as it is.</li>
</ul>

<h2>Put your project on GitHub</h2>

<p>Shippabel builds your app from GitHub. In Cursor you can ask: "Create a private GitHub repository for this project and push it. Do not include .env files." The free check also accepts a zip file.</p>

<h2>What does the check look for?</h2>

<p>It reads your project and lists in plain words what is in the way, for example a missing app icon, a default package name, no privacy policy or a secret file in the code. Settings such as the package name and version number can be fixed for you. Pictures such as the icon you add yourself.</p>

<h2>Your store page and screenshots</h2>

<p>Google Play wants a name, a short description, a full description, an icon, a feature graphic, at least two screenshots and a link to a privacy policy. Shippabel writes three versions of the text for you to choose from. The <a href="https://shippabel.com/blog/google-play-screenshots-guide">screenshot guide</a> has the exact picture sizes.</p>

<h2>What happens when you publish?</h2>

<p>Shippabel builds a signed Android App Bundle in the cloud and uploads it to the internal testing track in your own Play Console, where you can install it on your phone. Making it public is a step you take in Play Console. If your developer account is a personal one created after 13 November 2023, Google first requires a <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test with 12 testers for 14 days</a>. Then comes Google's <a href="https://shippabel.com/blog/how-long-does-google-play-review-take">review, which can take up to seven days</a>.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9866151" target="_blank" rel="noopener noreferrer">Google Play Console Help: preview assets for your store listing</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-bolt-app-to-google-play",
    title: "How to publish a Bolt.new app to Google Play",
    excerpt: "Connect your Bolt project to GitHub, check it, and get it into Google Play's testing track. What it takes, and how long a first launch really takes.",
    category: "Guide",
    readTime: "5 min read",
    date: "2026-05-31",
    updated: "2026-12-07",
    related: ["turn-a-web-app-into-an-android-app", "google-play-12-testers-rule", "google-play-screenshots-guide"],
    content: `
<p><strong>The short answer:</strong> Bolt can save your project to GitHub, and Shippabel can build an Android app from there. A first public launch is not a one-day job, though: a new personal Google account has to run a two-week test with 12 people before the app can be public.</p>

<h2>Step 1: connect Bolt to GitHub</h2>

<p>Open your project in Bolt and select the GitHub icon at the top right. Log in to GitHub, authorize Bolt and install its GitHub app, for all your repositories or only the ones you pick. Bolt's help says you need an individual GitHub account for this; organisations are set up separately. After that, Bolt saves your changes to GitHub as you work.</p>

<h2>Step 2: check what Bolt built</h2>

<p>A Bolt web app is usually a Vite project, which Shippabel can wrap as an Android app: it adds the files an Android app needs and keeps your screens as they are. If you asked for a mobile app and got an Expo project, it is built as it is. The <a href="https://shippabel.com/scan">free check</a> reads your project and lists what is in the way.</p>

<h2>Step 3: keep secret keys off the phone</h2>

<p>Someone who downloads an Android app can read what is inside it. A secret key for a payment or AI service must stay on a server. Copy this into Bolt:</p>

<pre><code>List every API key this app uses in code that runs on the user's device. For each secret one, move the call to a server function so the key never reaches the app. Leave public keys, such as a Supabase anon key, where they are.</code></pre>

<h2>Step 4: store page, build and upload</h2>

<p>Add an icon, <a href="https://shippabel.com/blog/google-play-screenshots-guide">screenshots</a> and a <a href="https://shippabel.com/blog/app-privacy-policy-guide">privacy policy</a>, and choose one of the three store texts Shippabel writes. Shippabel then builds a signed app in the cloud and uploads it to the internal testing track in your Play Console.</p>

<h2>How long does it really take?</h2>

<table>
<tr><td>The free check</td><td>About 30 seconds</td></tr>
<tr><td>Cloud build</td><td>Usually 10 to 20 minutes</td></tr>
<tr><td>Closed test, for new personal accounts</td><td>At least 14 days</td></tr>
<tr><td>Google's review</td><td>Up to seven days, sometimes longer</td></tr>
</table>

<p>Plan on about three weeks for a first launch. Here is <a href="https://shippabel.com/blog/google-play-12-testers-rule">how to get through the 12-tester test</a>.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.bolt.new/integrations/git" target="_blank" rel="noopener noreferrer">Bolt Help: GitHub integration</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859751" target="_blank" rel="noopener noreferrer">Google Play Console Help: publish your app</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "google-play-screenshots-guide",
    title: "Google Play screenshots: sizes and rules (2026)",
    excerpt: "The exact sizes and rules for screenshots, the feature graphic and the icon on Google Play, and what Google recommends you leave out.",
    category: "Design",
    readTime: "4 min read",
    date: "2026-05-31",
    updated: "2026-12-07",
    related: ["google-play-review-what-they-check", "app-privacy-policy-guide", "how-long-does-google-play-review-take"],
    content: `
<p><strong>The short answer:</strong> you need at least two screenshots, as JPEG or 24-bit PNG without transparency, with each side between 320 and 3,840 pixels and the long side no more than 2.3 times the short side. To be eligible for promotion, add at least four at 1080 pixels or more, such as 1080 × 1920.</p>

<h2>What does Google Play require?</h2>

<table>
<tr><td><strong>Screenshots</strong></td><td>At least 2. JPEG or 24-bit PNG (no alpha), up to 8 MB each, sides from 320 to 3,840 pixels, long side at most 2.3 times the short side</td></tr>
<tr><td><strong>Feature graphic</strong></td><td>1024 × 500 pixels, JPEG or 24-bit PNG (no alpha)</td></tr>
<tr><td><strong>App icon</strong></td><td>512 × 512 pixels, 32-bit PNG, up to 1024 KB</td></tr>
</table>

<p>You need all three to publish your store page.</p>

<h2>Why can a capture from your own phone be too tall?</h2>

<p>Some phones make pictures that break the 2.3 rule. A 1080 × 2400 capture passes (2.22 times), but 1080 × 2520 does not (2.33 times). Crop it, for example by cutting away the status bar and the bottom buttons.</p>

<h2>What does Google recommend?</h2>

<p>These are recommendations, not requirements. Google says that ignoring them can change how your pictures are shown or limit your chances of promotion.</p>

<ul>
<li>Show the real app, with captures of your own screens.</li>
<li>Add a tagline only if it is needed, and keep it under 20% of the picture.</li>
<li>Leave out calls to action such as "Download now" or "Try now".</li>
<li>Leave out claims about ranking or awards.</li>
<li>Avoid pictures of devices, because they go out of date quickly and can put some people off.</li>
<li>Tidy the status bar: full battery and signal, no stray notifications.</li>
</ul>

<h2>Which picture should come first?</h2>

<ol>
<li>The screen where the main thing happens.</li>
<li>The result people get from it.</li>
<li>What makes your app different from others like it.</li>
<li>Settings or account screens only if they matter.</li>
</ol>

<h2>Making them with Shippabel</h2>

<p>Shippabel's screenshot editor makes up to five tall pictures (9:16) with captions and coloured backgrounds, and shows your screen inside a phone outline. If you want to follow Google's advice about device pictures too, upload your own captures to Play Console instead.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9866151" target="_blank" rel="noopener noreferrer">Google Play Console Help: preview assets for your store listing</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "google-play-review-what-they-check",
    title: "What Google checks during Play review (and how to pass)",
    excerpt: "What Google asks for before it reviews your app, the two rules wrapped web apps should know, and what to do if your app is rejected.",
    category: "Google Play",
    readTime: "5 min read",
    date: "2026-05-31",
    updated: "2026-12-07",
    related: ["how-long-does-google-play-review-take", "google-play-data-safety-form", "app-privacy-policy-guide"],
    content: `
<p><strong>The short answer:</strong> your app has to work and do something useful, your store page has to match the app, and your declarations have to be true: privacy policy, Data safety, ads, content rating, target audience and, if people must sign in, a way in for the reviewer. Fill in all of them before you send the app for review.</p>

<h2>What must be filled in first?</h2>

<ul>
<li><strong>Privacy policy.</strong> Every app needs one, linked in Play Console and inside the app. Here is <a href="https://shippabel.com/blog/app-privacy-policy-guide">what it must say</a>.</li>
<li><strong>Data safety.</strong> Every developer has to complete it accurately. Here is <a href="https://shippabel.com/blog/google-play-data-safety-form">how to fill it in</a>.</li>
<li><strong>Ads.</strong> Say whether your app contains ads.</li>
<li><strong>App access.</strong> If parts of the app are behind a sign-in, give Google the details needed to get in.</li>
<li><strong>Content rating.</strong> Answer the questionnaire, or your app may be listed as "Unrated".</li>
<li><strong>Target audience.</strong> Say which age group the app is for.</li>
</ul>

<h2>Can a wrapped web app pass?</h2>

<p>Two rules matter when your app is a web app in an Android wrapper. Google does not allow apps whose main purpose is to show a website in a web view without the owner's permission. And it does not allow apps with only limited functionality and content, such as an app that is nothing but text. So wrap an app that does something, not your marketing page.</p>

<h2>Mistakes worth checking for</h2>

<ul>
<li>Crashes, buttons that do nothing, or "coming soon" screens.</li>
<li>A description or screenshots that promise things the app does not do.</li>
<li>A Data safety form that does not match what the app collects.</li>
<li>Asking for permissions, such as camera or location, that the app never uses.</li>
</ul>

<h2>How long does review take?</h2>

<p>Plan for <a href="https://shippabel.com/blog/how-long-does-google-play-review-take">up to seven days</a>, and longer in exceptional cases.</p>

<h2>What if you are rejected?</h2>

<p>For an update, Google says you can fix the issue and send it again, or appeal. For a first app that is still a draft, you cannot publish until the errors are fixed. Read the reason in Play Console before you change anything.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859455" target="_blank" rel="noopener noreferrer">Google Play Console Help: prepare your app for review</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/10144311" target="_blank" rel="noopener noreferrer">Google Play policy: User Data</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9898783" target="_blank" rel="noopener noreferrer">Google Play policy: functionality, content and user experience</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9899034" target="_blank" rel="noopener noreferrer">Google Play policy: spam</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859751" target="_blank" rel="noopener noreferrer">Google Play Console Help: publish your app</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "app-privacy-policy-guide",
    title: "App privacy policy for Google Play: what it must include",
    excerpt: "Every app on Google Play needs a privacy policy, even if it collects nothing. What it must say, where it must be linked, and where to put it.",
    category: "Legal",
    readTime: "4 min read",
    date: "2026-04-02",
    updated: "2026-12-07",
    related: ["google-play-data-safety-form", "google-play-review-what-they-check", "google-play-developer-account-setup"],
    content: `
<p><strong>The short answer:</strong> every app on Google Play needs one, even an app that collects no data. Put it on a public web page (not a PDF), link it in Play Console and inside your app, and say what your app collects, what it does with it, how long it keeps it and how people can have it deleted.</p>

<h2>What must it include?</h2>

<ul>
<li>Who you are, and how to contact you about privacy</li>
<li>Which personal and sensitive data the app accesses, collects, uses and shares, and with whom</li>
<li>How the data is kept safe</li>
<li>How long you keep it, and how it gets deleted</li>
<li>A clear label, for example "Privacy policy" in the title</li>
<li>The developer name shown on your store page, or the name of your app</li>
</ul>

<h2>Where does it go?</h2>

<p>On a web address that is live, open to everyone, not blocked in some countries, not a PDF, and not something visitors can edit. A page on your own website works, and so does a free page on GitHub Pages. Add the link in Play Console and also somewhere inside the app, such as the settings screen.</p>

<h2>Do people create accounts in your app?</h2>

<p>Then they must be able to delete their account, both inside the app and on a web page outside it. Freezing or deactivating an account does not count.</p>

<h2>How do you write it?</h2>

<p>Start from what your app really does. Copy this into your AI tool:</p>

<pre><code>Read this project and list every kind of personal data it collects or sends anywhere, including through services for analytics, sign-in, payments or AI. Then write a privacy policy in plain English with my name, my contact email, how long data is kept and how people can have it deleted. Mark anything you are unsure about.</code></pre>

<p>Shippabel can also write a draft from the services it finds in your code. Whoever writes the first version, you are responsible for it being true: read it, fill in what is missing, and update it when your app changes. These are Google's rules; laws such as the GDPR can ask for more.</p>

<h2>Is it the same as the Data safety form?</h2>

<p>No. The <a href="https://shippabel.com/blog/google-play-data-safety-form">Data safety form</a> is a separate questionnaire in Play Console, and its answers have to match your policy.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/10144311" target="_blank" rel="noopener noreferrer">Google Play policy: User Data</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859455" target="_blank" rel="noopener noreferrer">Google Play Console Help: prepare your app for review</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-lovable-app",
    title: "How to publish your Lovable app to Google Play",
    excerpt: "Older Lovable projects can be wrapped as an Android app. Projects made since May 2026 use TanStack Start. How to tell which you have, and what to do.",
    category: "Guide",
    readTime: "5 min read",
    date: "2026-04-02",
    updated: "2026-12-07",
    related: ["turn-a-web-app-into-an-android-app", "google-play-12-testers-rule", "publish-bolt-app-to-google-play"],
    content: `
<p><strong>The short answer:</strong> it depends on when your project was made. Lovable projects built with React and Vite, the standard before 13 May 2026, can be wrapped as an Android app by Shippabel. Newer projects use TanStack Start, which Shippabel cannot wrap automatically yet. Check which one you have before you pay for anything.</p>

<h2>Which kind is your project?</h2>

<p>Connect the project to GitHub, open the file package.json there and look for "@tanstack/react-start". If it is there, your project uses TanStack Start. If it is not, and a file called index.html sits at the top of the repository, it is the older kind.</p>

<h2>Connect Lovable to GitHub</h2>

<p>In Lovable, open More, then Developer, then Git, then GitHub. A workspace owner or admin adds the GitHub connection once, then you connect the project. Lovable creates a new private repository and keeps it in step with your project. Connecting to GitHub is available on all plans.</p>

<h2>If your project uses React and Vite</h2>

<p>Run the <a href="https://shippabel.com/scan">free check</a>. Shippabel can wrap the app, fix the settings it can, write your store page, and build it. The finished app is uploaded to the internal testing track in your Play Console.</p>

<h2>If your project uses TanStack Start</h2>

<p>This kind of app prepares its pages on a server, and an Android app does not contain a server. TanStack Start has a mode that produces plain files instead, but we have not tested it with Lovable projects, and Shippabel does not wrap them yet. If that is your project, wait with buying a plan.</p>

<h2>After the upload</h2>

<p>A new personal developer account has to run a <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test with 12 testers for 14 days</a> before the app can be public. Plan on about three weeks from first upload to launch.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://docs.lovable.dev/features/upgrade-to-tanstack-start" target="_blank" rel="noopener noreferrer">Lovable Documentation: upgrade to TanStack Start</a></li>
<li><a href="https://docs.lovable.dev/integrations/github" target="_blank" rel="noopener noreferrer">Lovable Documentation: GitHub</a></li>
<li><a href="https://tanstack.com/start/latest/docs/framework/react/guide/spa-mode" target="_blank" rel="noopener noreferrer">TanStack Start: SPA mode</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-base44-app",
    title: "How to publish your Base44 app to Google Play",
    excerpt: "What it takes to get your code out of Base44, which Base44 projects can be wrapped as an Android app, and what stays online after you publish.",
    category: "Guide",
    readTime: "5 min read",
    date: "2026-04-02",
    updated: "2026-12-07",
    related: ["publish-lovable-app", "turn-a-web-app-into-an-android-app", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> you need your code on GitHub, which takes a Base44 Builder plan or higher, and the right kind of project. A Base44 app built with React and Vite can be wrapped as an Android app by Shippabel. One built with TanStack Start is a project Shippabel cannot wrap yet.</p>

<h2>Step 1: get your code out of Base44</h2>

<p>Base44's help says you need a Builder plan or higher to connect GitHub. Downloading the project as a zip file also needs a paid plan. The zip holds your screens, backend functions and data structure, but not your app's data, secrets or users.</p>

<h2>Step 2: check which kind you have</h2>

<p>Base44 describes two kinds of project. Open the file package.json. If it lists "@tanstack/react-start", your app uses TanStack Start. If it does not, and index.html sits at the top of the project next to package.json, it is a Vite app.</p>

<h2>What stays online?</h2>

<p>The Android app contains your screens. Your data, sign-in and backend functions keep running on a server, as they do for the web version. So try signing in and saving something in the Android version before you release it.</p>

<h2>Step 3: store page, build and upload</h2>

<p>Run the <a href="https://shippabel.com/scan">free check</a>, add an icon, <a href="https://shippabel.com/blog/google-play-screenshots-guide">screenshots</a> and a privacy policy, and choose your store text. Shippabel builds a signed app and uploads it to the internal testing track in your Play Console.</p>

<h2>What does it cost?</h2>

<table>
<tr><td>Google Play developer account</td><td>$25 once</td></tr>
<tr><td>Shippabel, one app</td><td>$99 once</td></tr>
<tr><td>Base44</td><td>A Builder plan or higher, for GitHub</td></tr>
</table>

<h2>After the upload</h2>

<p>A new personal developer account has to run a <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test with 12 testers for 14 days</a> before the app can be public.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://docs.base44.com/documentation/building-your-app/developer-tools" target="_blank" rel="noopener noreferrer">Base44 Documentation: developer tools</a></li>
<li><a href="https://docs.base44.com/developers/app-code/overview/project-structure" target="_blank" rel="noopener noreferrer">Base44 Documentation: project structure</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-chatgpt-built-app",
    title: "Built an app with ChatGPT? How to publish it to Google Play",
    excerpt: "ChatGPT wrote the code, but Google Play wants an Android app. Turn what you have into a project that can be built, then check it and upload it.",
    category: "Guide",
    readTime: "5 min read",
    date: "2026-04-02",
    updated: "2026-12-07",
    related: ["publish-replit-app-to-google-play", "how-much-does-it-cost-to-publish-an-app", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> ChatGPT gives you code, and Google Play wants a signed Android app. First get your code into one project on GitHub. If it is a web app made with Vite, Shippabel can turn it into an Android app, build it and upload it to your Play Console.</p>

<h2>What did ChatGPT give you?</h2>

<p>One web page, or a few files you pasted together, cannot be built as an app yet. Copy this into ChatGPT, together with your code:</p>

<pre><code>Turn my app into a Vite project that I can put on GitHub. Put index.html and package.json at the top, make "npm run build" run vite build, and give me every file with its full path. Keep the app looking and working the same.</code></pre>

<h2>Put it on GitHub</h2>

<p>Create a free GitHub account, make a new private repository and upload your files there. Leave out any file called .env, which is where secrets are usually kept.</p>

<h2>Four things to try before you publish</h2>

<ul>
<li><strong>Secret keys.</strong> Someone who downloads your app can read what is inside it. A key for an AI or payment service must stay on a server.</li>
<li><strong>No internet.</strong> Turn it off and see what the app does. An empty screen is a problem.</li>
<li><strong>Saved data.</strong> Close the app, open it again, and see whether things are still there.</li>
<li><strong>A small screen.</strong> Try every screen on a phone, with the keyboard open too.</li>
</ul>

<h2>Then publish</h2>

<p>Run the <a href="https://shippabel.com/scan">free check</a>, fix what it lists, and choose one of the three store texts Shippabel writes. Shippabel builds the app and uploads it to the internal testing track. A new personal account then has to run a <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test with 12 testers for 14 days</a> before the app can be public.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9898783" target="_blank" rel="noopener noreferrer">Google Play policy: functionality, content and user experience</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "publish-claude-code-app",
    title: "How to publish an app built with Claude Code to Google Play",
    excerpt: "Claude Code can prepare the project for you. What to ask it to check, which kinds of app can be built, and which steps happen in Google's console.",
    category: "Guide",
    readTime: "4 min read",
    date: "2026-04-02",
    updated: "2026-12-07",
    related: ["publish-cursor-app-to-google-play", "publish-v0-app-to-google-play", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> let Claude Code prepare the project, then let Shippabel do the store part. You need a Vite web app, or an Expo or Capacitor app, on GitHub. Next.js and Nuxt apps need a static export first. After that Shippabel can write the store page, build the app and upload it to your Play Console.</p>

<h2>What to ask Claude Code first</h2>

<pre><code>Check whether this project can be packaged as an Android app. Tell me if it is a Vite web app, Expo, Capacitor, Next.js or something else. If it is a Vite app, make sure index.html and package.json are at the top of the repository and that the build script runs vite build. Then search for secret keys that end up in the code users download, and propose how to move those calls to a server. Show me the changes before you make them.</code></pre>

<h2>What the free check adds</h2>

<p>Claude Code knows your code. The <a href="https://shippabel.com/scan">free check</a> looks at it with Google Play in mind: app icon, package name, version number, privacy policy link and secret files. Settings such as the package name and version can be fixed for you.</p>

<h2>Steps that happen in Google's console</h2>

<ul>
<li>Create a developer account ($25 once).</li>
<li>Create your app in Play Console the first time, and connect your account so the build can be uploaded.</li>
<li>Fill in the <a href="https://shippabel.com/blog/google-play-data-safety-form">Data safety form</a>, content rating and target audience.</li>
<li>For a new personal account, run the <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test with 12 testers for 14 days</a>.</li>
</ul>

<h2>Building and uploading</h2>

<p>Shippabel builds a signed Android App Bundle in the cloud, usually in 10 to 20 minutes, and uploads it to your internal testing track. You release it to the public from Play Console.</p>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859455" target="_blank" rel="noopener noreferrer">Google Play Console Help: prepare your app for review</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
  {
    slug: "vibe-coding-publish-app",
    title: "Vibe coding: how to publish your first app to Google Play",
    excerpt: "You built an app with an AI tool and you are not a developer. The whole way to Google Play in plain words, with the waits and the costs.",
    category: "Beginner",
    readTime: "5 min read",
    date: "2026-04-02",
    updated: "2026-12-07",
    related: ["how-much-does-it-cost-to-publish-an-app", "google-play-developer-account-setup", "google-play-12-testers-rule"],
    content: `
<p><strong>The short answer:</strong> you need your app's code on GitHub, a Google Play developer account ($25 once), a store page and a signed Android file. Shippabel does the technical parts for $99. Plan on about three weeks for a first launch on a new personal account, mostly because Google asks for a two-week test.</p>

<h2>What does publishing mean?</h2>

<ol>
<li><strong>Getting ready:</strong> making sure your app follows Google Play's rules.</li>
<li><strong>A store page:</strong> the name, text and pictures people see.</li>
<li><strong>Building:</strong> turning your code into a file Google Play accepts.</li>
<li><strong>Testing:</strong> you, and sometimes 12 others, try it first.</li>
<li><strong>Review and release:</strong> Google checks it, then people can download it.</li>
</ol>

<h2>Start with your tool</h2>

<p>What you have to do first depends on what made your app:</p>

<ul>
<li><a href="https://shippabel.com/blog/publish-lovable-app">Lovable</a></li>
<li><a href="https://shippabel.com/blog/publish-bolt-app-to-google-play">Bolt</a></li>
<li><a href="https://shippabel.com/blog/publish-google-ai-studio-app-to-google-play">Google AI Studio</a></li>
<li><a href="https://shippabel.com/blog/publish-cursor-app-to-google-play">Cursor</a></li>
<li><a href="https://shippabel.com/blog/publish-claude-code-app">Claude Code</a></li>
<li><a href="https://shippabel.com/blog/publish-chatgpt-built-app">ChatGPT</a></li>
<li><a href="https://shippabel.com/blog/publish-replit-app-to-google-play">Replit</a></li>
<li><a href="https://shippabel.com/blog/publish-v0-app-to-google-play">v0</a></li>
<li><a href="https://shippabel.com/blog/publish-base44-app">Base44</a></li>
</ul>

<h2>What does it cost?</h2>

<table>
<tr><td>Google Play developer account</td><td>$25 once</td></tr>
<tr><td>The check</td><td>Free</td></tr>
<tr><td>Publishing one app with Shippabel</td><td>$99 once</td></tr>
</table>

<p>Some AI tools need a paid plan before they hand over your code. The <a href="https://shippabel.com/blog/how-much-does-it-cost-to-publish-an-app">cost guide</a> has the whole picture, including Apple.</p>

<h2>The steps</h2>

<ol>
<li>Put your code on GitHub, a free place where code is stored.</li>
<li>Paste the link into the <a href="https://shippabel.com/scan">free check</a>.</li>
<li>Fix what it finds. Shippabel changes settings for you when you say so, and explains the rest in plain words.</li>
<li>Choose your store text and add screenshots.</li>
<li>Create the app in Google's Play Console and connect your account. We walk you through it.</li>
<li>Press build. The finished app lands in your internal testing track, where you can try it on your phone.</li>
<li>Run the <a href="https://shippabel.com/blog/google-play-12-testers-rule">closed test</a> if Google asks for it, then release from Play Console.</li>
</ol>

<h2>Sources</h2>

<ul>
<li><a href="https://support.google.com/googleplay/android-developer/answer/6112435" target="_blank" rel="noopener noreferrer">Google Play Console Help: get started with Play Console</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/14151465" target="_blank" rel="noopener noreferrer">Google Play Console Help: testing requirements for new personal developer accounts</a></li>
<li><a href="https://support.google.com/googleplay/android-developer/answer/9859751" target="_blank" rel="noopener noreferrer">Google Play Console Help: publish your app</a></li>
</ul>

<p><a href="https://shippabel.com/scan">Check your app for free →</a></p>
`,
  },
];

// "2026-11-02" -> "November 2, 2026". The date is read as UTC so it never slides to another day.
export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
