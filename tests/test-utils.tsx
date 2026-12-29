import { ChakraProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { LabProvider } from "@/components/lab/lab-provider";
import { ColorModeProvider } from "@/components/ui/color-mode";
import { system } from "@/lib/theme";

export function TestProviders({ children }: { children: ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <LabProvider>{children}</LabProvider>
      </ColorModeProvider>
    </ChakraProvider>
  );
}
