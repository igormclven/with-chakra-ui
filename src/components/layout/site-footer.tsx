import { Box, Flex, Link as ChakraLink, Text } from "@chakra-ui/react";
import NextLink from "next/link";

export function SiteFooter() {
  return (
    <Box as="footer" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
      <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} py="6">
        <Flex
          direction={{ base: "column", sm: "row" }}
          align={{ base: "flex-start", sm: "center" }}
          justify="space-between"
          gap="3"
        >
          <Text fontSize="sm" color="fg.muted">
            Chakra UI Lab · ejemplo modernizado de <strong>with-chakra-ui</strong> con Next.js 16 y
            Chakra UI v3.
          </Text>
          <Flex gap="4" fontSize="sm" flexWrap="wrap">
            <ChakraLink
              asChild
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              <NextLink href="/componentes">Componentes</NextLink>
            </ChakraLink>
            <ChakraLink
              asChild
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              <NextLink href="/playground">Playground</NextLink>
            </ChakraLink>
            <ChakraLink
              asChild
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              <NextLink href="/tabla">Tabla</NextLink>
            </ChakraLink>
            <ChakraLink
              asChild
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              <NextLink href="/formulario">Formulario</NextLink>
            </ChakraLink>
            <ChakraLink
              asChild
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              <NextLink href="/panel">Panel</NextLink>
            </ChakraLink>
            <ChakraLink
              asChild
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              <NextLink href="/animaciones">Animaciones</NextLink>
            </ChakraLink>
            <ChakraLink
              href="https://chakra-ui.com"
              target="_blank"
              rel="noopener noreferrer"
              color="fg.muted"
              textDecoration="none"
              _hover={{ color: "brand.fg" }}
            >
              Chakra UI
            </ChakraLink>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}
