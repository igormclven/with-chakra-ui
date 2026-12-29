import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";

export default function NotFound() {
  return (
    <Box
      maxW="3xl"
      mx="auto"
      px={{ base: "4", sm: "6" }}
      py={{ base: "16", md: "24" }}
      textAlign="center"
    >
      <Text fontSize="sm" fontWeight="bold" color="brand.fg" textTransform="uppercase" mb="3">
        Error 404
      </Text>
      <Heading as="h1" size="2xl" mb="4" letterSpacing="-0.04em">
        Esta página no existe
      </Heading>
      <Text color="fg.muted" mb="8" lineHeight="1.7">
        Puede que el enlace haya cambiado o que nunca haya existido. Prueba a volver al inicio o
        explora la galería de componentes.
      </Text>
      <Flex gap="3" justify="center" wrap="wrap">
        <Button asChild colorPalette="brand">
          <NextLink href="/">Volver al inicio</NextLink>
        </Button>
        <Button asChild variant="outline">
          <NextLink href="/componentes">Ver componentes</NextLink>
        </Button>
      </Flex>
    </Box>
  );
}
