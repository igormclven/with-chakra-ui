"use client";

import { Box, Flex, HStack, IconButton, Link as ChakraLink } from "@chakra-ui/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  LuChartColumn,
  LuFilePenLine,
  LuGithub,
  LuHouse,
  LuLayoutGrid,
  LuSlidersHorizontal,
  LuSparkles,
  LuTable,
} from "react-icons/lu";
import { ColorModeButton } from "@/components/ui/color-mode";

const navItems = [
  { href: "/", label: "Inicio", icon: LuHouse },
  { href: "/componentes", label: "Componentes", icon: LuLayoutGrid },
  { href: "/playground", label: "Playground", icon: LuSlidersHorizontal },
  { href: "/tabla", label: "Tabla", icon: LuTable },
  { href: "/formulario", label: "Formulario", icon: LuFilePenLine },
  { href: "/panel", label: "Panel", icon: LuChartColumn },
  { href: "/animaciones", label: "Animaciones", icon: LuSparkles },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="docked"
      borderBottomWidth="1px"
      borderColor="border"
      bg="bg.panel"
      backdropFilter="blur(12px)"
    >
      <Box maxW="6xl" mx="auto" px={{ base: "4", sm: "6", lg: "8" }} py="3">
        <Flex align="center" justify="space-between" gap="3" flexWrap="wrap">
          <ChakraLink
            asChild
            display="inline-flex"
            alignItems="center"
            gap="2.5"
            fontWeight="bold"
            letterSpacing="-0.02em"
            color="fg"
            textDecoration="none"
            _hover={{ textDecoration: "none", opacity: 0.85 }}
            flexShrink={0}
          >
            <NextLink href="/">
              <Box
                boxSize="8"
                rounded="lg"
                bgGradient="to-br"
                gradientFrom="#7928CA"
                gradientTo="#FF0080"
                display="grid"
                placeItems="center"
                color="white"
                fontSize="sm"
                fontWeight="black"
                aria-hidden="true"
              >
                C
              </Box>
              <Box as="span" fontSize="md">
                Chakra UI Lab
              </Box>
            </NextLink>
          </ChakraLink>

          <HStack
            order={{ base: 3, md: 2 }}
            width={{ base: "100%", md: "auto" }}
            justify={{ base: "space-between", sm: "flex-start", md: "flex-start" }}
            gap="1"
            flexWrap="wrap"
          >
            <HStack as="nav" aria-label="Navegación principal" gap="1" flexWrap="wrap">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const Icon = item.icon;

                return (
                  <ChakraLink
                    key={item.href}
                    asChild
                    px={{ base: "2.5", sm: "3" }}
                    py="2"
                    rounded="md"
                    fontSize="sm"
                    fontWeight="medium"
                    color={isActive ? "brand.fg" : "fg.muted"}
                    bg={isActive ? "brand.subtle" : "transparent"}
                    textDecoration="none"
                    _hover={{ bg: "bg.subtle", color: "fg", textDecoration: "none" }}
                  >
                    <NextLink href={item.href} aria-current={isActive ? "page" : undefined}>
                      <Box as="span" display="inline-flex" alignItems="center" gap="1.5">
                        <Icon aria-hidden="true" />
                        {item.label}
                      </Box>
                    </NextLink>
                  </ChakraLink>
                );
              })}
            </HStack>
          </HStack>

          <HStack order={{ base: 2, md: 3 }} gap="1">
            <ColorModeButton />
            <IconButton
              asChild
              variant="ghost"
              size="sm"
              aria-label="Repositorio en GitHub"
              title="Repositorio en GitHub"
            >
              <a
                href="https://github.com/igormclven/with-chakra-ui"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LuGithub />
              </a>
            </IconButton>
          </HStack>
        </Flex>
      </Box>
    </Box>
  );
}
