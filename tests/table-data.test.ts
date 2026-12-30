import { describe, expect, it } from "vitest";
import { TEAM_MEMBERS, formatJoinedDate, summarizeMembers } from "@/lib/table-data";

describe("table-data", () => {
  it("has unique ids and non-empty fields", () => {
    const ids = new Set(TEAM_MEMBERS.map((member) => member.id));
    expect(ids.size).toBe(TEAM_MEMBERS.length);
    for (const member of TEAM_MEMBERS) {
      expect(member.name.length).toBeGreaterThan(0);
      expect(member.score).toBeGreaterThanOrEqual(0);
      expect(member.score).toBeLessThanOrEqual(100);
      expect(Number.isNaN(Date.parse(member.joined))).toBe(false);
    }
  });

  it("summarizes rows by status and average score", () => {
    const summary = summarizeMembers(TEAM_MEMBERS);
    expect(summary.total).toBe(TEAM_MEMBERS.length);
    expect(summary.byStatus.Activo + summary.byStatus.Invitado + summary.byStatus.Inactivo).toBe(
      TEAM_MEMBERS.length,
    );
    const expectedAverage =
      Math.round(
        (TEAM_MEMBERS.reduce((total, member) => total + member.score, 0) / TEAM_MEMBERS.length) *
          10,
      ) / 10;
    expect(summary.averageScore).toBe(expectedAverage);
  });

  it("handles an empty list", () => {
    expect(summarizeMembers([])).toEqual({
      total: 0,
      byStatus: { Activo: 0, Invitado: 0, Inactivo: 0 },
      averageScore: 0,
    });
  });

  it("formats dates in Spanish with a stable UTC day", () => {
    expect(formatJoinedDate("2024-02-12")).toBe("12 feb 2024");
  });
});
