"use client";

import {
  Badge,
  Box,
  Button,
  ClientOnly,
  Flex,
  Heading,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
} from "@chakra-ui/react";
import {
  ACCENT_OPTIONS,
  DENSITY_OPTIONS,
  RADIUS_OPTIONS,
  type AccentName,
  type DensityName,
  type RadiusName,
} from "@/lib/lab-settings";
import { useColorMode } from "@/components/ui/color-mode";
import { useLabSettings } from "@/components/lab/lab-provider";

const modeValues = ["light", "dark", "system"] as const;
type ModeValue = (typeof modeValues)[number];

export function PlaygroundControls() {
  const { settings, ready, updateSettings, resetSettings } = useLabSettings();

  return (
    <Box
      as="aside"
      aria-labelledby="controles-heading"
      rounded="xl"
      borderWidth="1px"
      borderColor="border"
      bg="bg.panel"
      p={{ base: "4", md: "5" }}
      position={{ lg: "sticky" }}
      top={{ lg: "5" }}
    >
      <Heading as="h2" id="controles-heading" size="md" mb="4">
        Controles
      </Heading>

      <Stack gap="5">
        <Box>
          <Text fontWeight="semibold" fontSize="sm" mb="2">
            Modo de color
          </Text>
          <ClientOnly fallback={<Skeleton height="8" width="full" rounded="md" />}>
            <SimpleGrid columns={3} gap="2">
              {modeValues.map((mode) => (
                <ModeButton key={mode} mode={mode} />
              ))}
            </SimpleGrid>
          </ClientOnly>
        </Box>

        <Box>
          <Text fontWeight="semibold" fontSize="sm" mb="2">
            Paleta de acento
          </Text>
          <SimpleGrid columns={2} gap="2">
            {ACCENT_OPTIONS.map((option) => (
              <Button
                key={option.value}
                size="sm"
                variant={settings.accent === option.value ? "solid" : "outline"}
                colorPalette={option.value}
                aria-pressed={settings.accent === option.value}
                onClick={() => updateSettings({ accent: option.value as AccentName })}
              >
                {option.label}
              </Button>
            ))}
          </SimpleGrid>
        </Box>

        <Box>
          <Text fontWeight="semibold" fontSize="sm" mb="2">
            Radio
          </Text>
          <SimpleGrid columns={3} gap="2">
            {RADIUS_OPTIONS.map((option) => {
              const radius = option.value as RadiusName;
              return (
                <Button
                  key={radius}
                  size="sm"
                  variant={settings.radius === radius ? "solid" : "outline"}
                  colorPalette="brand"
                  rounded={radius}
                  aria-pressed={settings.radius === radius}
                  onClick={() => updateSettings({ radius })}
                >
                  {option.label}
                </Button>
              );
            })}
          </SimpleGrid>
        </Box>

        <Box>
          <Text fontWeight="semibold" fontSize="sm" mb="2">
            Densidad
          </Text>
          <SimpleGrid columns={2} gap="2">
            {DENSITY_OPTIONS.map((option) => {
              const density = option.value as DensityName;
              return (
                <Button
                  key={density}
                  size="sm"
                  variant={settings.density === density ? "solid" : "outline"}
                  colorPalette="brand"
                  aria-pressed={settings.density === density}
                  onClick={() => updateSettings({ density })}
                >
                  {option.label}
                </Button>
              );
            })}
          </SimpleGrid>
        </Box>

        <Box>
          <Button
            size="sm"
            variant={settings.motion ? "solid" : "outline"}
            colorPalette="brand"
            aria-pressed={settings.motion}
            onClick={() => updateSettings({ motion: !settings.motion })}
          >
            {settings.motion ? "Animaciones activas" : "Animaciones desactivadas"}
          </Button>
          <Text fontSize="sm" color="fg.muted" mt="2" lineHeight="1.6">
            Si tu sistema pide reducir el movimiento, se respetará aunque esta opción esté activa.
          </Text>
        </Box>

        <Flex align="center" justify="space-between" gap="3" wrap="wrap">
          <Button size="sm" variant="outline" onClick={resetSettings}>
            Restablecer
          </Button>
          <Badge variant="subtle" colorPalette={ready ? "green" : "gray"}>
            {ready ? "Preferencias cargadas" : "Cargando…"}
          </Badge>
        </Flex>
      </Stack>
    </Box>
  );
}

function ModeButton({ mode }: { mode: ModeValue }) {
  const { colorMode, setColorMode } = useColorMode();
  const labels: Record<ModeValue, string> = {
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  };

  return (
    <Button
      size="sm"
      variant={colorMode === mode ? "solid" : "outline"}
      colorPalette="brand"
      aria-pressed={colorMode === mode}
      onClick={() => setColorMode(mode)}
    >
      {labels[mode]}
    </Button>
  );
}
