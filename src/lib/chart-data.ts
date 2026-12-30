export interface MonthlyMetric {
  month: string;
  visits: number;
  conversions: number;
}

export interface PlanShare {
  plan: string;
  users: number;
  color: "brand" | "teal" | "orange" | "purple";
}

export const MONTHLY_METRICS: MonthlyMetric[] = [
  { month: "Ene", visits: 4200, conversions: 310 },
  { month: "Feb", visits: 5100, conversions: 380 },
  { month: "Mar", visits: 4800, conversions: 350 },
  { month: "Abr", visits: 6100, conversions: 470 },
  { month: "May", visits: 7300, conversions: 560 },
  { month: "Jun", visits: 6900, conversions: 520 },
  { month: "Jul", visits: 8100, conversions: 640 },
  { month: "Ago", visits: 7600, conversions: 590 },
  { month: "Sep", visits: 8900, conversions: 720 },
  { month: "Oct", visits: 9600, conversions: 790 },
  { month: "Nov", visits: 10200, conversions: 850 },
  { month: "Dic", visits: 11400, conversions: 980 },
];

export const PLAN_SHARES: PlanShare[] = [
  { plan: "Starter", users: 1240, color: "brand" },
  { plan: "Equipo", users: 860, color: "teal" },
  { plan: "Empresa", users: 320, color: "orange" },
];

export interface ChartTotals {
  visits: number;
  conversions: number;
  conversionRate: number;
  bestMonth: MonthlyMetric;
  totalUsers: number;
}

export function summarizeMetrics(metrics: readonly MonthlyMetric[]): ChartTotals {
  let visits = 0;
  let conversions = 0;
  let bestMonth = metrics[0];
  for (const metric of metrics) {
    visits += metric.visits;
    conversions += metric.conversions;
    if (!bestMonth || metric.conversions > bestMonth.conversions) bestMonth = metric;
  }
  return {
    visits,
    conversions,
    conversionRate: visits === 0 ? 0 : Math.round((conversions / visits) * 1000) / 10,
    bestMonth: bestMonth ?? { month: "-", visits: 0, conversions: 0 },
    totalUsers: PLAN_SHARES.reduce((total, share) => total + share.users, 0),
  };
}

export function planPercent(
  share: PlanShare,
  totalUsers = summarizeMetrics(MONTHLY_METRICS).totalUsers,
) {
  return totalUsers === 0 ? 0 : Math.round((share.users / totalUsers) * 1000) / 10;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("es-ES").format(value);
}

export function formatPercent(value: number): string {
  return `${new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(value)} %`;
}
