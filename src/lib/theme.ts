import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const systemFontStack =
  'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
const monoFontStack =
  '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, ui-monospace, monospace';

export const themeConfig = defineConfig({
  theme: {
    breakpoints: {
      sm: "40em",
      md: "52em",
      lg: "64em",
      xl: "80em",
      "2xl": "96em",
    },
    tokens: {
      colors: {
        brand: {
          50: { value: "#fbf5ff" },
          100: { value: "#f3e8ff" },
          200: { value: "#e9d5ff" },
          300: { value: "#d8b4fe" },
          400: { value: "#c084fc" },
          500: { value: "#a855f7" },
          600: { value: "#9333ea" },
          700: { value: "#7e22ce" },
          800: { value: "#6b21a8" },
          900: { value: "#581c87" },
          950: { value: "#3b0764" },
        },
      },
      fonts: {
        heading: { value: systemFontStack },
        body: { value: systemFontStack },
        mono: { value: monoFontStack },
      },
    },
    semanticTokens: {
      colors: {
        brand: {
          solid: {
            value: { _light: "{colors.brand.600}", _dark: "{colors.brand.500}" },
          },
          contrast: { value: "{colors.white}" },
          fg: {
            value: { _light: "{colors.brand.700}", _dark: "{colors.brand.200}" },
          },
          muted: {
            value: { _light: "{colors.brand.100}", _dark: "{colors.brand.900}" },
          },
          subtle: {
            value: { _light: "{colors.brand.100}", _dark: "{colors.brand.900}" },
          },
          emphasized: {
            value: { _light: "{colors.brand.200}", _dark: "{colors.brand.800}" },
          },
          focusRing: {
            value: { _light: "{colors.brand.500}", _dark: "{colors.brand.300}" },
          },
        },
      },
    },
  },
  globalCss: {
    "html, body": {
      bg: "bg",
      color: "fg",
    },
    body: {
      fontFamily: "body",
      minHeight: "100dvh",
    },
    "::selection": {
      bg: "brand.200",
      color: "brand.950",
    },
  },
});

export const system = createSystem(defaultConfig, themeConfig);

export default system;
