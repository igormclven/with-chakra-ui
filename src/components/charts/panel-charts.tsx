"use client";

import { Badge, Box, SimpleGrid, Stack, Stat, Table, Text, useToken } from "@chakra-ui/react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DemoCard } from "@/components/showcase/demo-card";
import {
  MONTHLY_METRICS,
  PLAN_SHARES,
  formatNumber,
  formatPercent,
  planPercent,
  summarizeMetrics,
  type PlanShare,
} from "@/lib/chart-data";

function ChartFrame({
  title,
  description,
  children,
  summary,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  summary: React.ReactNode;
}) {
  return (
    <DemoCard title={title} description={description}>
      <Stack gap="4">
        <Box
          as="figure"
          h="17rem"
          m="0"
          aria-label={`${title}: ${description}`}
          data-testid="chart-frame"
        >
          {children}
        </Box>
        {summary}
      </Stack>
    </DemoCard>
  );
}

export function PanelCharts() {
  const [brand, teal, orange, purple, grid, axis, fg, fgMuted] = useToken("colors", [
    "brand.solid",
    "teal.solid",
    "orange.solid",
    "purple.solid",
    "border",
    "fg.muted",
    "fg",
    "fg.subtle",
  ]);

  const palette: Record<PlanShare["color"], string> = {
    brand,
    teal,
    orange,
    purple,
  };

  const totals = summarizeMetrics(MONTHLY_METRICS);

  return (
    <Stack gap="6">
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="4">
        <Stat.Root borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Visitas</Stat.Label>
          <Stat.ValueText>{formatNumber(totals.visits)}</Stat.ValueText>
        </Stat.Root>
        <Stat.Root borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Conversiones</Stat.Label>
          <Stat.ValueText>{formatNumber(totals.conversions)}</Stat.ValueText>
        </Stat.Root>
        <Stat.Root borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Tasa de conversión</Stat.Label>
          <Stat.ValueText>{formatPercent(totals.conversionRate)}</Stat.ValueText>
        </Stat.Root>
        <Stat.Root borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Mejor mes</Stat.Label>
          <Stat.ValueText>
            {totals.bestMonth.month} · {formatNumber(totals.bestMonth.conversions)}
          </Stat.ValueText>
        </Stat.Root>
      </SimpleGrid>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" alignItems="start">
        <ChartFrame
          title="Visitas mensuales"
          description="Área con la evolución de visitas a lo largo del año."
          summary={
            <Table.Root size="sm" variant="line">
              <Table.Caption>Datos del gráfico: visitas por mes</Table.Caption>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>Mes</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="end">Visitas</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {MONTHLY_METRICS.map((metric) => (
                  <Table.Row key={metric.month}>
                    <Table.Cell>{metric.month}</Table.Cell>
                    <Table.Cell textAlign="end" fontFamily="mono">
                      {formatNumber(metric.visits)}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          }
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_METRICS} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
              <defs>
                <linearGradient id="visits-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={brand} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={brand} stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke={axis} tick={{ fill: fgMuted, fontSize: 12 }} />
              <YAxis stroke={axis} tick={{ fill: fgMuted, fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: "var(--chakra-colors-bg-panel)",
                  borderColor: grid,
                  color: fg,
                }}
              />
              <Area
                type="monotone"
                dataKey="visits"
                name="Visitas"
                stroke={brand}
                fill="url(#visits-fill)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartFrame>

        <ChartFrame
          title="Conversiones por mes"
          description="Barras con el número de conversiones registradas cada mes."
          summary={
            <Table.Root size="sm" variant="line">
              <Table.Caption>Datos del gráfico: conversiones por mes</Table.Caption>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>Mes</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="end">Conversiones</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {MONTHLY_METRICS.map((metric) => (
                  <Table.Row key={metric.month}>
                    <Table.Cell>{metric.month}</Table.Cell>
                    <Table.Cell textAlign="end" fontFamily="mono">
                      {formatNumber(metric.conversions)}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          }
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_METRICS} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
              <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke={axis} tick={{ fill: fgMuted, fontSize: 12 }} />
              <YAxis stroke={axis} tick={{ fill: fgMuted, fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: "var(--chakra-colors-bg-panel)",
                  borderColor: grid,
                  color: fg,
                }}
              />
              <Bar dataKey="conversions" name="Conversiones" fill={teal} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>

        <ChartFrame
          title="Usuarios por plan"
          description="Distribución de usuarios según el plan contratado."
          summary={
            <Stack gap="2" as="ul" listStyleType="none">
              {PLAN_SHARES.map((share) => (
                <Stack
                  key={share.plan}
                  as="li"
                  direction="row"
                  justify="space-between"
                  align="center"
                  fontSize="sm"
                >
                  <Badge variant="subtle" colorPalette={share.color}>
                    {share.plan}
                  </Badge>
                  <Text fontFamily="mono">
                    {formatNumber(share.users)} ({formatPercent(planPercent(share))})
                  </Text>
                </Stack>
              ))}
            </Stack>
          }
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PLAN_SHARES}
                dataKey="users"
                nameKey="plan"
                innerRadius="45%"
                outerRadius="75%"
                paddingAngle={3}
              >
                {PLAN_SHARES.map((share) => (
                  <Cell key={share.plan} fill={palette[share.color]} />
                ))}
              </Pie>
              <Legend wrapperStyle={{ color: fgMuted, fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: "var(--chakra-colors-bg-panel)",
                  borderColor: grid,
                  color: fg,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartFrame>

        <DemoCard
          title="Notas de lectura"
          description="Las gráficas usan los tokens de color de Chakra UI, por lo que cambian con el modo claro/oscuro y la paleta del playground."
        >
          <Stack gap="3">
            <Text fontSize="sm" color="fg.muted">
              Cada gráfica incluye una tabla equivalente con los mismos datos para lectores de
              pantalla y para copiar valores.
            </Text>
            <Text fontSize="sm" color="fg.muted">
              Los datos viven en <code>src/lib/chart-data.ts</code> y las transformaciones se
              prueban en <code>tests/chart-data.test.ts</code>.
            </Text>
          </Stack>
        </DemoCard>
      </SimpleGrid>
    </Stack>
  );
}
