"use client";

import {
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Input,
  Progress,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import { Field } from "@/components/ui/field";
import { DENSITY_STYLES } from "@/lib/lab-settings";
import { useLabSettings } from "@/components/lab/lab-provider";

export function PlaygroundPreview() {
  const { settings } = useLabSettings();
  const density = DENSITY_STYLES[settings.density];

  return (
    <Box
      aria-labelledby="preview-heading"
      rounded="xl"
      borderWidth="1px"
      borderColor="border"
      bg="bg.panel"
      p={density.padding}
      colorPalette={settings.accent}
      data-testid="playground-preview"
    >
      <Flex align="center" justify="space-between" gap="3" mb="4" wrap="wrap">
        <Heading as="h2" id="preview-heading" size="md">
          Vista previa
        </Heading>
        <Badge variant="subtle" colorPalette="brand">
          paleta: {settings.accent}
        </Badge>
      </Flex>

      <Stack gap={density.gap}>
        <Card.Root
          rounded={settings.radius}
          borderColor="brand.200"
          bg="bg.subtle"
          p={density.cardPadding}
        >
          <Flex
            direction={{ base: "column", sm: "row" }}
            align={{ base: "flex-start", sm: "center" }}
            justify="space-between"
            gap={density.gap}
          >
            <Box>
              <Text
                fontSize="xs"
                fontWeight="bold"
                color="brand.fg"
                textTransform="uppercase"
                letterSpacing="0.08em"
              >
                Resumen
              </Text>
              <Heading as="h3" size="md" mt="1">
                {settings.density === "compact" ? "Vista compacta" : "Vista cómoda"}
              </Heading>
              <Text fontSize="sm" color="fg.muted" mt="1">
                Radio {settings.radius} · Movimiento {settings.motion ? "activo" : "desactivado"}
              </Text>
            </Box>
            <Badge colorPalette="brand" variant="solid" size="md">
              Activo
            </Badge>
          </Flex>

          <Flex gap={density.gap} mt={density.gap} wrap="wrap">
            <Button colorPalette="brand">Acción principal</Button>
            <Button variant="outline" colorPalette="brand">
              Secundaria
            </Button>
            <Button variant="ghost" colorPalette="brand">
              Fantasma
            </Button>
          </Flex>
        </Card.Root>

        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={density.gap}>
          <Field label="Campo de ejemplo">
            <Input id="playground-email" placeholder="tu@email.com" rounded={settings.radius} />
          </Field>
          <Box>
            <Flex justify="space-between" mb="2" fontSize="sm">
              <Text fontWeight="semibold">Progreso del proyecto</Text>
              <Text fontFamily="mono">64%</Text>
            </Flex>
            <Progress.Root value={64} colorPalette="brand" size="sm">
              <Progress.Track rounded={settings.radius}>
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </Box>
        </SimpleGrid>

        <Alert.Root status="info" rounded={settings.radius}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Vista previa en vivo</Alert.Title>
            <Alert.Description>
              Los componentes reaccionan a la paleta, el radio, la densidad y el movimiento
              seleccionados.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      </Stack>
    </Box>
  );
}
