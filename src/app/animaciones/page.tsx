import { Box } from "@chakra-ui/react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { AnimationShowcase } from "@/components/showcase/animation-showcase";

export const metadata: Metadata = {
  title: "Animaciones",
  description:
    "Animaciones con Motion que respetan prefers-reduced-motion y el interruptor de movimiento del laboratorio de tema.",
};

export default function AnimationsPage() {
  return (
    <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <PageHeader
        eyebrow="Movimiento"
        title="Animaciones con Motion"
        description="Reveal al hacer scroll, listas escalonadas, hover/press y presencia con AnimatePresence. Todo se desactiva con prefers-reduced-motion o desde el interruptor de movimiento del playground."
      />
      <AnimationShowcase />
    </Box>
  );
}
