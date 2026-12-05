// What to say when someone pastes where their app runs, or where they built it, instead of its code.
// The steps were checked against each tool's own help pages on 2026-12-05. Menus move: check again
// before changing them.

export interface CodeHelp {
  title: string;
  steps: string[];
}

const address = (tool: string, steps: string[]): CodeHelp => ({ title: `That's a ${tool} address, not your app's code`, steps });

const privateRepository = "The repository it makes is private: if we say we can't find it, press “Continue with GitHub”.";

const chatgpt: CodeHelp = {
  title: "That's where your ChatGPT Site runs, not its code",
  steps: [
    "In ChatGPT, open Work or Codex and ask: “Export the source code of my Site as a zip file.”",
    "Upload the zip under “I have a file”.",
    "Good to know: a Site that saves data or has sign-in runs that part on ChatGPT's servers. It does not come along into an Android app by itself.",
  ],
};

const lovable = address("Lovable", [
  "In Lovable, open More → Developer → Git → GitHub and press Connect. Then paste the GitHub link here.",
  privateRepository,
]);

const bolt = address("Bolt", [
  "In Bolt, press the GitHub icon at the top right, sign in and press Create repository. Then paste the GitHub link here.",
  "Or, on a computer, press your project's name at the top left, then Download, and upload the zip under “I have a file”.",
]);

const replit = address("Replit", [
  "In your Replit project, open Tools, then Git, and connect it to GitHub. Then paste the GitHub link here.",
  "Or open the three-dot menu at the top of the file list, choose Download as zip, and upload it under “I have a file”.",
]);

const base44 = address("Base44", [
  "Base44 only hands out your code on its Builder plan or higher.",
  "With that plan, press More actions at the top right, then Git connection → Connect GitHub.",
  "Or choose Export project as ZIP in the same menu and upload the zip under “I have a file”.",
]);

const v0 = address("v0", [
  "In v0, open the project menu (…), then Settings → GitHub → Connect. Then paste the GitHub link here.",
  privateRepository,
]);

const unknown: CodeHelp = {
  title: "That doesn't look like a GitHub link",
  steps: [
    "We read your app's code, not the running app. In the tool you built it with, look for GitHub, Export or Download.",
    "Then paste the GitHub link here (github.com/your-name/your-app), or upload a zip under “I have a file”.",
  ],
};

// Keyed by what parseGitHubLink remembers about a link it turned away: the last two parts of the address.
const bySite: Record<string, CodeHelp> = {
  "chatgpt.site": chatgpt,
  "lovable.app": lovable,
  "lovable.dev": lovable,
  "bolt.new": bolt,
  "bolt.host": bolt,
  "replit.com": replit,
  "replit.app": replit,
  "replit.dev": replit,
  "base44.app": base44,
  "base44.com": base44,
  "v0.app": v0,
  "v0.dev": v0,
};

// A GitHub address that is not an app gets the plain "it should look like" message instead.
export const codeHelp = (site: string): CodeHelp | null => (site === "github.com" ? null : (bySite[site] ?? unknown));
