import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ComponentShowcase } from "@/components/showcase/component-showcase";
import { FormAndLayoutShowcase } from "@/components/showcase/form-and-layout-showcase";
import { OverlayShowcase } from "@/components/showcase/overlay-showcase";

export const metadata: Metadata = {
  title: "Componentes",
  description:
    "Galería interactiva de componentes de Chakra UI v3: botones, formularios, selección, feedback, tablas, overlays y más.",
};

export default function ComponentsPage() {
  return (
    <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <PageHeader
        eyebrow="Galería"
        title="Componentes de Chakra UI v3"
        description="Una muestra práctica de los componentes más usados, con estados interactivos, accesibilidad y composición mediante subcomponentes."
      />
      <ComponentShowcase />
      <Box mt="6">
        <FormAndLayoutShowcase />
      </Box>
      <Box mt="6">
        <OverlayShowcase />
      </Box>
    </Box>
  );
}
