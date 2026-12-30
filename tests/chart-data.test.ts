import { describe, expect, it } from "vitest";
import {
  MONTHLY_METRICS,
  PLAN_SHARES,
  formatNumber,
  formatPercent,
  planPercent,
  summarizeMetrics,
} from "@/lib/chart-data";

describe("chart-data", () => {
  it("summarizes visits, conversions and the best month", () => {
    const totals = summarizeMetrics(MONTHLY_METRICS);
    expect(totals.visits).toBe(90200);
    expect(totals.conversions).toBe(7160);
    expect(totals.conversionRate).toBe(7.9);
    expect(totals.bestMonth.month).toBe("Dic");
    expect(totals.totalUsers).toBe(2420);
  });

  it("handles empty data", () => {
    const totals = summarizeMetrics([]);
    expect(totals).toEqual({
      visits: 0,
      conversions: 0,
      conversionRate: 0,
      bestMonth: { month: "-", visits: 0, conversions: 0 },
      totalUsers: 2420,
    });
  });

  it("computes plan percentages that add up to ~100", () => {
    const percentages = PLAN_SHARES.map((share) => planPercent(share));
    expect(percentages.reduce((sum, value) => sum + value, 0)).toBeCloseTo(99.9, 1);
    expect(planPercent(PLAN_SHARES[0], 0)).toBe(0);
  });

  it("formats numbers and percentages in Spanish", () => {
    expect(formatNumber(90200)).toBe("90.200");
    expect(formatPercent(7.9)).toBe("7,9 %");
    expect(formatPercent(12.34)).toBe("12,3 %");
  });
});
