export const LAB_STORAGE_KEY = "with-chakra-ui:lab-settings";

export const ACCENT_OPTIONS = [
  { value: "purple", label: "Violeta" },
  { value: "pink", label: "Rosa" },
  { value: "teal", label: "Turquesa" },
  { value: "blue", label: "Azul" },
] as const;

export const RADIUS_OPTIONS = [
  { value: "sm", label: "Pequeño" },
  { value: "md", label: "Medio" },
  { value: "xl", label: "Grande" },
] as const;

export const DENSITY_OPTIONS = [
  { value: "compact", label: "Compacta" },
  { value: "comfortable", label: "Cómoda" },
] as const;

export type AccentName = (typeof ACCENT_OPTIONS)[number]["value"];
export type RadiusName = (typeof RADIUS_OPTIONS)[number]["value"];
export type DensityName = (typeof DENSITY_OPTIONS)[number]["value"];

export interface LabSettings {
  accent: AccentName;
  radius: RadiusName;
  density: DensityName;
  motion: boolean;
}

export const DEFAULT_LAB_SETTINGS: LabSettings = {
  accent: "purple",
  radius: "md",
  density: "comfortable",
  motion: true,
};

export const DENSITY_STYLES: Record<
  DensityName,
  { gap: number; padding: number; cardPadding: number }
> = {
  compact: { gap: 3, padding: 4, cardPadding: 4 },
  comfortable: { gap: 5, padding: 6, cardPadding: 6 },
};

const accentValues = new Set<string>(ACCENT_OPTIONS.map((option) => option.value));
const radiusValues = new Set<string>(RADIUS_OPTIONS.map((option) => option.value));
const densityValues = new Set<string>(DENSITY_OPTIONS.map((option) => option.value));

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAccent(value: unknown): value is AccentName {
  return typeof value === "string" && accentValues.has(value);
}

function isRadius(value: unknown): value is RadiusName {
  return typeof value === "string" && radiusValues.has(value);
}

function isDensity(value: unknown): value is DensityName {
  return typeof value === "string" && densityValues.has(value);
}

export function parseLabSettings(value: unknown): LabSettings | null {
  if (!isRecord(value)) return null;

  const keys = Object.keys(value);
  if (keys.length !== 4) return null;

  if (
    !isAccent(value.accent) ||
    !isRadius(value.radius) ||
    !isDensity(value.density) ||
    typeof value.motion !== "boolean"
  ) {
    return null;
  }

  return {
    accent: value.accent,
    radius: value.radius,
    density: value.density,
    motion: value.motion,
  };
}

export function mergeLabSettings(current: LabSettings, patch: unknown): LabSettings {
  if (!isRecord(patch)) return current;

  return {
    accent: isAccent(patch.accent) ? patch.accent : current.accent,
    radius: isRadius(patch.radius) ? patch.radius : current.radius,
    density: isDensity(patch.density) ? patch.density : current.density,
    motion: typeof patch.motion === "boolean" ? patch.motion : current.motion,
  };
}

export function getLabSnippet(settings: LabSettings): string {
  const density = DENSITY_STYLES[settings.density];

  return `import { Box, Button, Flex } from "@chakra-ui/react";

export function Preview() {
  return (
    <Box
      colorPalette="${settings.accent}"
      rounded="${settings.radius}"
      p="${density.padding}"
      data-motion="${settings.motion ? "on" : "off"}"
    >
      <Flex gap="${density.gap}" align="center" wrap="wrap">
        <Button>Acción principal</Button>
        <Button variant="outline">Acción secundaria</Button>
      </Flex>
    </Box>
  );
}`;
}
