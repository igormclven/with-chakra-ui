import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { AdvancedFormShowcase } from "@/components/showcase/advanced-form-showcase";

export const metadata: Metadata = {
  title: "Formulario avanzado",
  description:
    "Formulario con react-hook-form y zod v4 usando los componentes Field de Chakra UI v3: validación, errores por campo y envío asíncrono.",
};

export default function FormPage() {
  return (
    <Box maxW="3xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <PageHeader
        eyebrow="Formularios"
        title="Formulario con react-hook-form y zod"
        description="Esquema zod v4 compartido entre cliente y tests, validación accesible con Field de Chakra UI v3, envío asíncrono con estados de carga, errores de servidor mapeados por campo y reinicio tras éxito."
      />
      <AdvancedFormShowcase />
    </Box>
  );
}
