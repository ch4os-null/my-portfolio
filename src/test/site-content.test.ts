import { describe, expect, it } from "vitest";
import {
  about,
  focusAreas,
  getPrivateRepoRequestHref,
  heroSecurityProfile,
  process,
  projects,
  securityNotes,
  site,
  technicalStack,
} from "@/content/site";

describe("portfolio site content", () => {
  it("positions the portfolio for Ibrahim Atoyebi Khalilullah without age references", () => {
    expect(site.owner).toBe("Ibrahim Atoyebi Khalilullah");
    expect(site.role).toContain("Software Engineer");
    expect(site.role).toContain("Full-Stack Developer");
    expect(site.role).toContain("Security Researcher");
    expect(site.email).toBe("ch4osnull@gmail.com");
    expect(site.cv).toBe("/Ibrahim_Atoyebi_CV.pdf");
    expect(about.summary).toEqual([
      { label: "Backend", value: "FastAPI" },
      { label: "Frontend", value: "Next.js" },
      { label: "Study", value: "Ladoke Akintola University of Technology (LAUTECH)" },
      { label: "Focus", value: "AppSec" },
    ]);
  });

  it("includes StudentHive, DevManuals storefront architecture, expanded tech stack, and security notes", () => {
    expect(heroSecurityProfile.controls.map((c) => c.title)).toEqual([
      "Next.js BFF",
      "httpOnly Cookie Auth",
      "FastAPI Input Hardening",
      "PostgreSQL",
    ]);
    expect(focusAreas).toHaveLength(3);
    expect(securityNotes).toHaveLength(3);
    expect(process).toHaveLength(4);
    expect(projects.map((project) => project.slug)).toEqual(["studenthive", "devmanuals"]);

    const studentHive = projects[0];
    expect(studentHive.liveUrl).toBe("https://studenthive.com.ng");
    expect(studentHive.repoVisibility).toBe("private");
    expect(getPrivateRepoRequestHref(studentHive)).toBe(
      "mailto:ch4osnull@gmail.com?subject=Private%20Repo%20Access%20Request%20-%20StudentHive&body=Hi%20Ibrahim%2C%20I%20would%20like%20to%20request%20access%20to%20the%20StudentHive%20repository.",
    );

    const devManuals = projects[1];
    expect(devManuals.title).toBe("DevManuals (Digital Storefront for Technical Books)");
    expect(devManuals.liveUrl?.trim()).toBe("");
    expect(devManuals.repoVisibility).toBe("public");
    expect(devManuals.flow).toEqual([
      "Caddy HTTPS Proxy",
      "Go + Templ/HTMX Server",
      "Payment Webhook & Token Engine",
      "SQLite (WAL Mode)",
    ]);
    expect(devManuals.tradeoffs.length).toBeGreaterThan(0);

    expect(technicalStack.flatMap((row) => row.items)).toEqual(
      expect.arrayContaining(["Go", "SQLite (WAL)", "Templ", "HTMX", "Caddy", "systemd"]),
    );
  });
});
