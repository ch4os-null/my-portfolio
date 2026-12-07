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
} from "@/content/site";

describe("portfolio site content", () => {
  it("positions the portfolio for Ibrahim Atoyebi Khalilullah without age references", () => {
    expect(site.owner).toBe("Ibrahim Atoyebi Khalilullah");
    expect(site.role).toContain("Software Engineer");
    expect(site.role).toContain("Full-Stack Developer");
    expect(site.role).toContain("Security Researcher");
    expect(site.email).toBe("ch4osnull@gmail.com");
    expect(about.summary).toEqual([
      { label: "Backend", value: "FastAPI" },
      { label: "Frontend", value: "Next.js" },
      { label: "Study", value: "Ladoke Akintola University of Technology (LAUTECH)" },
      { label: "Focus", value: "AppSec" },
    ]);
  });

  it("includes StudentHive liveUrl, private repo request href, 2 flagship works, security notes, and process", () => {
    expect(heroSecurityProfile.controls.map((c) => c.title)).toEqual([
      "Next.js BFF",
      "httpOnly Cookie Auth",
      "FastAPI Input Hardening",
      "PostgreSQL",
    ]);
    expect(focusAreas).toHaveLength(3);
    expect(securityNotes).toHaveLength(3);
    expect(process).toHaveLength(4);
    expect(projects.map((project) => project.slug)).toEqual(["studenthive", "programming-books"]);

    const studentHive = projects[0];
    expect(studentHive.liveUrl).toBe("https://studenthive.com.ng");
    expect(studentHive.repoVisibility).toBe("private");
    expect(getPrivateRepoRequestHref(studentHive)).toBe(
      "mailto:ch4osnull@gmail.com?subject=Private%20Repo%20Access%20Request%20-%20StudentHive&body=Hi%20Ibrahim%2C%20I%20would%20like%20to%20request%20access%20to%20the%20StudentHive%20repository.",
    );

    const books = projects[1];
    expect(books.liveUrl?.trim()).toBe("");
    expect(books.repoVisibility).toBe("public");
  });
});
