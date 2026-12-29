import { describe, expect, it } from "vitest";
import { system, themeConfig } from "@/lib/theme";

interface ThemeShape {
  theme: {
    tokens: {
      colors: { brand: Record<string, { value: string }> };
      fonts: { body: { value: string }; mono: { value: string } };
    };
    semanticTokens: { colors: { brand: { solid: { value: unknown } } } };
    breakpoints: Record<string, string>;
  };
  globalCss: Record<string, unknown>;
}

const config = themeConfig as unknown as ThemeShape;

describe("Chakra system theme", () => {
  it("defines the custom brand palette and semantic tokens", () => {
    expect(Object.keys(config.theme.tokens.colors.brand)).toHaveLength(11);
    expect(config.theme.semanticTokens.colors.brand.solid.value).toEqual({
      _light: "{colors.brand.600}",
      _dark: "{colors.brand.500}",
    });
    expect(config.theme.tokens.colors.brand["600"]?.value).toBe("#9333ea");
  });

  it("preserves the original breakpoints and system font stacks", () => {
    expect(config.theme.breakpoints).toMatchObject({
      sm: "40em",
      md: "52em",
      lg: "64em",
      xl: "80em",
    });
    expect(config.theme.tokens.fonts.body.value).toContain("system-ui");
    expect(config.theme.tokens.fonts.mono.value).toContain("monospace");
  });

  it("creates a usable system with global styles", () => {
    expect(system).toBeDefined();
    expect(config.globalCss["html, body"]).toMatchObject({ bg: "bg", color: "fg" });
  });
});
