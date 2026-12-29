import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EmotionRegistry } from "@/components/ui/emotion-registry";
import { Provider } from "@/components/ui/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Chakra UI Lab · Next.js 16 + Chakra UI v3",
    template: "%s · Chakra UI Lab",
  },
  description:
    "Ejemplo modernizado de Next.js 16 App Router con Chakra UI v3, React 19, TypeScript y un laboratorio interactivo de temas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <EmotionRegistry>
          <Provider>{children}</Provider>
        </EmotionRegistry>
      </body>
    </html>
  );
}
