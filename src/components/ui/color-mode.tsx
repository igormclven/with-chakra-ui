"use client";

import type { IconButtonProps, SpanProps } from "@chakra-ui/react";
import { ClientOnly, IconButton, Skeleton, Span } from "@chakra-ui/react";
import { ThemeProvider, useTheme } from "next-themes";
import type { ThemeProviderProps } from "next-themes";
import * as React from "react";
import { LuMonitor, LuMoon, LuSun } from "react-icons/lu";

export type ColorMode = "light" | "dark" | "system";

export interface ColorModeProviderProps extends ThemeProviderProps {}

export function ColorModeProvider(props: ColorModeProviderProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    />
  );
}

export interface UseColorModeReturn {
  colorMode: ColorMode;
  resolvedColorMode: "light" | "dark";
  setColorMode: (colorMode: ColorMode) => void;
  cycleColorMode: () => void;
}

export function useColorMode(): UseColorModeReturn {
  const { theme, resolvedTheme, setTheme, forcedTheme } = useTheme();
  const colorMode = (forcedTheme ?? theme ?? "system") as ColorMode;
  const resolvedColorMode = (resolvedTheme ?? "light") as "light" | "dark";

  const setColorMode = (nextColorMode: ColorMode) => {
    setTheme(nextColorMode);
  };

  const cycleColorMode = () => {
    const next: ColorMode =
      colorMode === "light" ? "dark" : colorMode === "dark" ? "system" : "light";
    setTheme(next);
  };

  return { colorMode, resolvedColorMode, setColorMode, cycleColorMode };
}

export function useColorModeValue<T>(light: T, dark: T) {
  const { resolvedColorMode } = useColorMode();
  return resolvedColorMode === "dark" ? dark : light;
}

export function ColorModeIcon() {
  const { colorMode } = useColorMode();
  if (colorMode === "dark") return <LuMoon />;
  if (colorMode === "system") return <LuMonitor />;
  return <LuSun />;
}

const colorModeLabels: Record<ColorMode, string> = {
  light: "claro",
  dark: "oscuro",
  system: "sistema",
};

interface ColorModeButtonProps extends Omit<IconButtonProps, "aria-label"> {}

export const ColorModeButton = React.forwardRef<HTMLButtonElement, ColorModeButtonProps>(
  function ColorModeButton(props, ref) {
    const { colorMode, cycleColorMode } = useColorMode();
    const nextMode: ColorMode =
      colorMode === "light" ? "dark" : colorMode === "dark" ? "system" : "light";

    return (
      <ClientOnly fallback={<Skeleton boxSize="9" rounded="md" />}>
        <IconButton
          onClick={cycleColorMode}
          variant="ghost"
          aria-label={`Modo de color: ${colorModeLabels[colorMode]}. Cambiar a ${colorModeLabels[nextMode]}`}
          title={`Modo de color: ${colorModeLabels[colorMode]}. Cambiar a ${colorModeLabels[nextMode]}`}
          size="sm"
          ref={ref}
          {...props}
          css={[{ _icon: { width: "5", height: "5" } }, props.css]}
        >
          <ColorModeIcon />
        </IconButton>
      </ClientOnly>
    );
  },
);

export const LightMode = React.forwardRef<HTMLSpanElement, SpanProps>(
  function LightMode(props, ref) {
    return (
      <Span
        color="fg"
        display="contents"
        colorPalette="gray"
        colorScheme="light"
        ref={ref}
        {...props}
        className={["chakra-theme light", props.className].filter(Boolean).join(" ")}
      />
    );
  },
);

export const DarkMode = React.forwardRef<HTMLSpanElement, SpanProps>(function DarkMode(props, ref) {
  return (
    <Span
      color="fg"
      display="contents"
      colorPalette="gray"
      colorScheme="dark"
      ref={ref}
      {...props}
      className={["chakra-theme dark", props.className].filter(Boolean).join(" ")}
    />
  );
});
