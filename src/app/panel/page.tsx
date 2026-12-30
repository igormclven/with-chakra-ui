import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { PanelCharts } from "@/components/charts/panel-charts";

export const metadata: Metadata = {
  title: "Panel de gráficas",
  description:
    "Panel con gráficas Recharts estilizadas con tokens de Chakra UI: área, barras y donut con tablas equivalentes accesibles.",
};

export default function PanelPage() {
  return (
    <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <PageHeader
        eyebrow="Gráficas"
        title="Panel de métricas con Recharts"
        description="Recharts 3 sobre componentes cliente, colores derivados de los tokens de Chakra UI (cambian con el tema) y una tabla de datos equivalente por gráfica para no depender del color."
      />
      <PanelCharts />
    </Box>
  );
}
