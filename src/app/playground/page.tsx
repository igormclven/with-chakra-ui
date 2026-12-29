import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Playground } from "@/components/playground/playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Laboratorio interactivo de tema de Chakra UI v3: cambia paleta, radio, densidad, movimiento y modo de color, y copia el snippet resultante.",
};

export default function PlaygroundPage() {
  return (
    <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <PageHeader
        eyebrow="Playground"
        title="Laboratorio de tema"
        description="Ajusta los tokens del sistema en vivo, comprueba cómo responden los componentes y copia el snippet con la configuración activa. Tus preferencias se guardan en este navegador."
      />
      <Playground />
    </Box>
  );
}
