import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Link as ChakraLink,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import {
  LuArrowRight,
  LuChartColumn,
  LuExternalLink,
  LuFilePenLine,
  LuFlaskConical,
  LuLayoutGrid,
  LuSparkles,
  LuTable,
} from "react-icons/lu";

const stackBadges = [
  "Next.js 16.5",
  "React 19.3",
  "Chakra UI 3.38",
  "Emotion 11.14",
  "TypeScript 7.1",
  "TanStack Table 9",
  "Zod 4",
  "Recharts 3",
  "Motion 15",
];

export function HomeHero() {
  return (
    <Box
      as="section"
      pt={{ base: "14", md: "24" }}
      pb={{ base: "12", md: "20" }}
      position="relative"
      overflow="hidden"
    >
      <Box
        aria-hidden="true"
        position="absolute"
        inset="0"
        bgGradient="to-br"
        gradientFrom="#7928CA"
        gradientTo="#FF0080"
        opacity="0.08"
        pointerEvents="none"
      />
      <Flex direction="column" align="center" textAlign="center" gap="6" position="relative">
        <Badge colorPalette="brand" variant="surface" size="lg" px="3" py="1">
          Ejemplo modernizado · Next.js 16 App Router
        </Badge>

        <Heading
          as="h1"
          fontFamily="heading"
          fontSize={{ base: "4xl", sm: "5xl", md: "7xl" }}
          lineHeight="0.95"
          letterSpacing="-0.06em"
        >
          with{" "}
          <Box
            as="span"
            bgGradient="to-r"
            gradientFrom="#7928CA"
            gradientTo="#FF0080"
            bgClip="text"
          >
            chakra-ui
          </Box>
        </Heading>

        <Text color="fg.muted" fontSize={{ base: "md", md: "xl" }} maxW="2xl" lineHeight="1.7">
          El ejemplo original de Chakra UI para Next.js, reconstruido con App Router, React 19,
          TypeScript estricto y Chakra UI v3. Explora componentes accesibles, prueba el tema en vivo
          y reutiliza el patrón en tus proyectos.
        </Text>

        <HStack gap="3" flexWrap="wrap" justify="center">
          <Button asChild colorPalette="brand" size="lg">
            <NextLink href="/componentes">
              Ver componentes
              <LuLayoutGrid />
            </NextLink>
          </Button>
          <Button asChild variant="outline" size="lg">
            <NextLink href="/playground">
              Abrir playground
              <LuArrowRight />
            </NextLink>
          </Button>
        </HStack>

        <Flex gap="2" flexWrap="wrap" justify="center" mt="2">
          {stackBadges.map((label) => (
            <Badge key={label} variant="subtle" colorPalette="gray" size="md">
              {label}
            </Badge>
          ))}
        </Flex>
      </Flex>
    </Box>
  );
}

const exploreCards = [
  {
    href: "/componentes",
    title: "Galería de componentes",
    description:
      "Botones, formularios, selección, feedback, overlays y patrones compuestos de Chakra UI v3.",
    icon: LuLayoutGrid,
  },
  {
    href: "/playground",
    title: "Playground de tema",
    description:
      "Cambia paleta, radio, densidad y movimiento; persiste tus preferencias y copia el snippet.",
    icon: LuFlaskConical,
  },
  {
    href: "/tabla",
    title: "Tabla de datos",
    description:
      "TanStack Table v9 con orden accesible, búsqueda, paginación y selección de filas.",
    icon: LuTable,
  },
  {
    href: "/formulario",
    title: "Formulario avanzado",
    description:
      "react-hook-form y zod v4 con Field de Chakra, envío asíncrono y errores por campo.",
    icon: LuFilePenLine,
  },
  {
    href: "/panel",
    title: "Panel de gráficas",
    description: "Recharts 3 con colores del tema y tablas equivalentes accesibles.",
    icon: LuChartColumn,
  },
  {
    href: "/animaciones",
    title: "Animaciones",
    description: "Motion con reveal, escalonado, hover/press y presencia respetando el movimiento.",
    icon: LuSparkles,
  },
] as const;

export function ExploreCards() {
  return (
    <Box
      as="section"
      aria-labelledby="explorar-heading"
      pt={{ base: "4", md: "6" }}
      pb={{ base: "12", md: "16" }}
    >
      <Heading as="h2" id="explorar-heading" size="lg" mb="6" letterSpacing="-0.03em">
        Explora la demo
      </Heading>
      <Flex direction={{ base: "column", md: "row" }} gap="4" flexWrap="wrap">
        {exploreCards.map((card) => {
          const Icon = card.icon;
          return (
            <ChakraLink
              key={card.href}
              asChild
              flex={{ base: "auto", md: "1 1 18rem" }}
              textDecoration="none"
              _hover={{ textDecoration: "none" }}
            >
              <NextLink href={card.href}>
                <Box
                  height="100%"
                  rounded="xl"
                  borderWidth="1px"
                  borderColor="border"
                  bg="bg.panel"
                  p="6"
                  transition="border-color 0.2s ease, transform 0.2s ease"
                  _hover={{ borderColor: "brand.400", transform: "translateY(-2px)" }}
                >
                  <Flex align="center" justify="space-between" gap="3" mb="3">
                    <Box
                      boxSize="10"
                      rounded="lg"
                      bg="brand.subtle"
                      color="brand.fg"
                      display="grid"
                      placeItems="center"
                    >
                      <Icon aria-hidden="true" />
                    </Box>
                    <Box color="fg.muted" aria-hidden="true">
                      <LuArrowRight />
                    </Box>
                  </Flex>
                  <Heading as="h3" size="md" mb="2" color="fg">
                    {card.title}
                  </Heading>
                  <Text color="fg.muted" fontSize="sm" lineHeight="1.7">
                    {card.description}
                  </Text>
                </Box>
              </NextLink>
            </ChakraLink>
          );
        })}
      </Flex>
    </Box>
  );
}

const resources = [
  {
    href: "https://chakra-ui.com",
    title: "Chakra UI",
    description: "Sistema de componentes accesibles y tema personalizable.",
  },
  {
    href: "https://nextjs.org",
    title: "Next.js",
    description: "Framework de React con App Router y renderizado híbrido.",
  },
  {
    href: "https://github.com/igormclven/with-chakra-ui",
    title: "Repositorio",
    description: "Código fuente de este ejemplo en GitHub.",
  },
] as const;

export function ResourceLinks() {
  return (
    <Box as="section" aria-labelledby="recursos-heading" pb={{ base: "12", md: "16" }}>
      <Heading as="h2" id="recursos-heading" size="lg" mb="6" letterSpacing="-0.03em">
        Recursos del ecosistema
      </Heading>
      <Flex direction={{ base: "column", md: "row" }} gap="4">
        {resources.map((resource) => (
          <ChakraLink
            key={resource.href}
            href={resource.href}
            target="_blank"
            rel="noopener noreferrer"
            flex="1"
            textDecoration="none"
            _hover={{ textDecoration: "none" }}
          >
            <Box
              height="100%"
              rounded="xl"
              borderWidth="1px"
              borderColor="border"
              bg="bg.panel"
              p="5"
              transition="border-color 0.2s ease"
              _hover={{ borderColor: "brand.400" }}
            >
              <HStack justify="space-between" mb="2">
                <Heading as="h3" size="sm" color="fg">
                  {resource.title}
                </Heading>
                <Box color="fg.muted" aria-hidden="true">
                  <LuExternalLink />
                </Box>
              </HStack>
              <Text color="fg.muted" fontSize="sm" lineHeight="1.6">
                {resource.description}
              </Text>
            </Box>
          </ChakraLink>
        ))}
      </Flex>
    </Box>
  );
}
