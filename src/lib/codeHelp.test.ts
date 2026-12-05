import { describe, expect, it } from "vitest";
import { codeHelp } from "./codeHelp";
import { NOT_A_LINK } from "./githubLink";

const text = (site: string) => {
  const help = codeHelp(site)!;
  return [help.title, ...help.steps].join(" ");
};

describe("help for someone who pasted something other than their code", () => {
  it("names the tool the address belongs to", () => {
    const tools: [string, string][] = [
      ["chatgpt.site", "ChatGPT"],
      ["lovable.app", "Lovable"], ["lovable.dev", "Lovable"],
      ["bolt.new", "Bolt"], ["bolt.host", "Bolt"],
      ["replit.com", "Replit"], ["replit.app", "Replit"], ["replit.dev", "Replit"],
      ["base44.app", "Base44"], ["base44.com", "Base44"],
      ["v0.app", "v0"], ["v0.dev", "v0"],
    ];
    for (const [site, tool] of tools) expect(codeHelp(site)!.title, site).toContain(tool);
  });

  it("says how to get the code out of each tool", () => {
    expect(text("chatgpt.site")).toContain("Export the source code of my Site");
    expect(text("lovable.app")).toContain("More → Developer → Git → GitHub");
    expect(text("bolt.new")).toContain("GitHub icon");
    expect(text("replit.com")).toContain("Download as zip");
    expect(text("base44.app")).toContain("Git connection");
    expect(text("v0.app")).toContain("Settings → GitHub");
  });

  it("does not send people into a dead end: it says what costs extra or does not come along", () => {
    expect(text("base44.app")).toContain("Builder plan");
    expect(text("chatgpt.site")).toMatch(/does not come along into an Android app/);
  });

  it("warns that Lovable and v0 make a private repository, and names the button that handles it", () => {
    for (const site of ["lovable.app", "v0.app"]) expect(text(site), site).toMatch(/private.*Continue with GitHub/);
  });

  it("still helps with a site it does not know, or text that is not a link", () => {
    for (const site of ["vercel.app", "example.com", NOT_A_LINK]) {
      expect(codeHelp(site)!.title, site).toBe("That doesn't look like a GitHub link");
      expect(text(site), site).toMatch(/GitHub, Export or Download/);
    }
  });

  it("has nothing to add for a GitHub address that is not a project", () => {
    expect(codeHelp("github.com")).toBeNull();
  });
});
