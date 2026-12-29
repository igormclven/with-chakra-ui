"use client";

import { Box, Link as ChakraLink } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { useLabSettings } from "@/components/lab/lab-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Toaster } from "@/components/ui/toaster";

export function AppShell({ children }: { children: ReactNode }) {
  const { settings } = useLabSettings();

  return (
    <Box
      minH="100dvh"
      display="flex"
      flexDirection="column"
      bg="bg"
      color="fg"
      colorPalette={settings.accent}
      data-motion={settings.motion ? "on" : "off"}
      data-density={settings.density}
      data-radius={settings.radius}
      data-accent={settings.accent}
    >
      <SkipLink />
      <SiteHeader />
      <Box as="main" id="contenido" flex="1" tabIndex={-1} outline="none">
        {children}
      </Box>
      <SiteFooter />
      <Toaster />
    </Box>
  );
}

function SkipLink() {
  return (
    <ChakraLink
      href="#contenido"
      position="absolute"
      left="1rem"
      top="-4rem"
      zIndex="popover"
      px="4"
      py="2"
      rounded="md"
      bg="brand.solid"
      color="brand.contrast"
      fontWeight="semibold"
      _focusVisible={{ top: "1rem" }}
    >
      Saltar al contenido
    </ChakraLink>
  );
}
