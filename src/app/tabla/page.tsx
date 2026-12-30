import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { DataTableShowcase } from "@/components/showcase/data-table-showcase";

export const metadata: Metadata = {
  title: "Tabla de datos",
  description:
    "Tabla de datos accesible con TanStack Table v9 y Chakra UI v3: orden por columna, búsqueda, paginación y selección de filas.",
};

export default function TablePage() {
  return (
    <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <PageHeader
        eyebrow="Datos"
        title="Tabla de datos con TanStack Table"
        description="Modelo headless de TanStack Table v9 combinado con la tabla de Chakra UI v3: orden accesible con aria-sort, filtro global, paginación, selección de filas y estado vacío."
      />
      <DataTableShowcase />
    </Box>
  );
}
