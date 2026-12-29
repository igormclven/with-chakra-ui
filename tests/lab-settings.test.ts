import { describe, expect, it } from "vitest";
import {
  ACCENT_OPTIONS,
  DEFAULT_LAB_SETTINGS,
  DENSITY_STYLES,
  getLabSnippet,
  mergeLabSettings,
  parseLabSettings,
} from "@/lib/lab-settings";

describe("lab settings", () => {
  it("parses a valid complete settings object", () => {
    expect(
      parseLabSettings({
        accent: "pink",
        radius: "xl",
        density: "compact",
        motion: false,
      }),
    ).toEqual({
      accent: "pink",
      radius: "xl",
      density: "compact",
      motion: false,
    });
  });

  it("rejects malformed, partial, invalid, and extra-key settings", () => {
    expect(parseLabSettings(null)).toBeNull();
    expect(parseLabSettings([])).toBeNull();
    expect(parseLabSettings("dark")).toBeNull();
    expect(parseLabSettings({ accent: "pink" })).toBeNull();
    expect(parseLabSettings({ ...DEFAULT_LAB_SETTINGS, accent: "neon" })).toBeNull();
    expect(parseLabSettings({ ...DEFAULT_LAB_SETTINGS, radius: "full" })).toBeNull();
    expect(parseLabSettings({ ...DEFAULT_LAB_SETTINGS, density: "huge" })).toBeNull();
    expect(parseLabSettings({ ...DEFAULT_LAB_SETTINGS, motion: "yes" })).toBeNull();
    expect(parseLabSettings({ ...DEFAULT_LAB_SETTINGS, extra: true })).toBeNull();
  });

  it("merges valid patches and ignores invalid values", () => {
    expect(mergeLabSettings(DEFAULT_LAB_SETTINGS, { accent: "teal" })).toEqual({
      ...DEFAULT_LAB_SETTINGS,
      accent: "teal",
    });

    expect(
      mergeLabSettings(DEFAULT_LAB_SETTINGS, {
        radius: "xl",
        density: "compact",
        motion: false,
      }),
    ).toEqual({
      accent: "purple",
      radius: "xl",
      density: "compact",
      motion: false,
    });

    expect(mergeLabSettings(DEFAULT_LAB_SETTINGS, { accent: "neon", motion: "yes" })).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
    expect(mergeLabSettings(DEFAULT_LAB_SETTINGS, null)).toEqual(DEFAULT_LAB_SETTINGS);
  });

  it("exposes all accent options and consistent density styles", () => {
    expect(ACCENT_OPTIONS.map((option) => option.value)).toEqual([
      "purple",
      "pink",
      "teal",
      "blue",
    ]);
    expect(DENSITY_STYLES.compact.padding).toBeLessThan(DENSITY_STYLES.comfortable.padding);
    expect(DENSITY_STYLES.compact.gap).toBeLessThan(DENSITY_STYLES.comfortable.gap);
  });

  it("generates an updated snippet for the active settings", () => {
    const snippet = getLabSnippet({
      accent: "teal",
      radius: "xl",
      density: "compact",
      motion: false,
    });

    expect(snippet).toContain('colorPalette="teal"');
    expect(snippet).toContain('rounded="xl"');
    expect(snippet).toContain('p="4"');
    expect(snippet).toContain('gap="3"');
    expect(snippet).toContain('data-motion="off"');
  });
});
