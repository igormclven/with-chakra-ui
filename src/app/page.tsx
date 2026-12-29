import { Box, Heading, Text } from "@chakra-ui/react";
import { Suspense } from "react";
import { StreamedPanel } from "@/components/home/streamed-panel";
import { StreamingFallback } from "@/components/home/streaming-fallback";
import { ExploreCards, HomeHero, ResourceLinks } from "@/components/home/home-hero";

export default function HomePage() {
  return (
    <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} pb={{ base: "12", md: "16" }}>
      <HomeHero />
      <ExploreCards />

      <Box as="section" aria-labelledby="streaming-heading" pb={{ base: "12", md: "16" }}>
        <Heading as="h2" id="streaming-heading" size="lg" mb="2" letterSpacing="-0.03em">
          Streaming y SSR
        </Heading>
        <Text color="fg.muted" mb="6" maxW="2xl" lineHeight="1.7">
          Chakra UI v3 funciona con Server Components y streaming. Este bloque se resuelve en el
          servidor y sus estilos viajan en el HTML inicial.
        </Text>
        <Suspense fallback={<StreamingFallback />}>
          <StreamedPanel />
        </Suspense>
      </Box>

      <ResourceLinks />
    </Box>
  );
}
