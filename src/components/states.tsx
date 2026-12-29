import { Box, Button, Flex, Heading, Skeleton, Text } from "@chakra-ui/react";
import NextLink from "next/link";

export function RouteLoading() {
  return (
    <Box
      as="output"
      display="block"
      aria-busy="true"
      maxW="6xl"
      mx="auto"
      px={{ base: "4", sm: "6", lg: "8" }}
      py={{ base: "10", md: "14" }}
    >
      <Skeleton height="6" width="8rem" rounded="full" mb="4" />
      <Skeleton height="12" width="min(100%, 28rem)" rounded="lg" mb="4" />
      <Skeleton height="5" width="min(100%, 40rem)" rounded="md" mb="8" />
      <SimpleGridPlaceholder />
    </Box>
  );
}

function SimpleGridPlaceholder() {
  return (
    <Flex gap="5" direction={{ base: "column", lg: "row" }}>
      <Skeleton height="80" flex="1" rounded="xl" />
      <Skeleton height="80" flex="2" rounded="xl" />
    </Flex>
  );
}

export function RouteError({ reset, digest }: { reset: () => void; digest?: string }) {
  return (
    <Box
      maxW="3xl"
      mx="auto"
      px={{ base: "4", sm: "6" }}
      py={{ base: "16", md: "24" }}
      textAlign="center"
    >
      <Text fontSize="sm" fontWeight="bold" color="fg.error" textTransform="uppercase" mb="3">
        Algo no ha ido bien
      </Text>
      <Heading as="h1" size="2xl" mb="4" letterSpacing="-0.04em">
        No se pudo cargar esta sección
      </Heading>
      <Text color="fg.muted" mb="8" lineHeight="1.7">
        Ha ocurrido un error inesperado al renderizar la página. Puedes reintentar o volver al
        inicio.
      </Text>
      {digest ? (
        <Text fontSize="xs" color="fg.muted" fontFamily="mono" mb="6">
          Referencia: {digest}
        </Text>
      ) : null}
      <Flex gap="3" justify="center" wrap="wrap">
        <Button colorPalette="brand" onClick={reset}>
          Reintentar
        </Button>
        <Button asChild variant="outline">
          <NextLink href="/">Volver al inicio</NextLink>
        </Button>
      </Flex>
    </Box>
  );
}
