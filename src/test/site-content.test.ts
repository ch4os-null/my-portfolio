import { describe, expect, it } from "vitest";
import { about, focusAreas, heroSecurityProfile, process, projects, securityNotes, site } from "@/content/site";

describe("portfolio site content", () => {
  it("positions the portfolio for Ibrahim Atoyebi Khalilullah", () => {
    expect(site.owner).toBe("Ibrahim Atoyebi Khalilullah");
    expect(site.role).toContain("Software Engineer");
    expect(site.role).toContain("Full-Stack Developer");
    expect(site.role).toContain("Security Researcher");
    expect(site.email).toBe("ch4osnull@gmail.com");
    expect(about.summary).toEqual([
      { label: "Backend", value: "FastAPI" },
      { label: "Frontend", value: "Next.js" },
      { label: "Study", value: "LAUTECH" },
      { label: "Focus", value: "AppSec" },
    ]);
  });

  it("includes StudentHive security posture, 2 flagship works, security notes, process, and focus areas", () => {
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
  });
});
