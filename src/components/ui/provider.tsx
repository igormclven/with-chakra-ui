"use client";

import { ChakraProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { LabProvider } from "@/components/lab/lab-provider";
import { system } from "@/lib/theme";
import { ColorModeProvider } from "./color-mode";

export function Provider({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <LabProvider>
          <AppShell>{children}</AppShell>
        </LabProvider>
      </ColorModeProvider>
    </ChakraProvider>
  );
}
