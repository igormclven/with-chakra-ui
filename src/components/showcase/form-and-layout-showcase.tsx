"use client";

import {
  Accordion,
  Alert,
  Box,
  Button,
  Flex,
  Heading,
  Input,
  NativeSelect,
  Separator,
  SimpleGrid,
  Stack,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { LuChevronDown, LuCircleCheck, LuLock } from "react-icons/lu";
import { DemoCard, DemoGrid } from "@/components/showcase/demo-card";
import { Field } from "@/components/ui/field";

export function FormAndLayoutShowcase() {
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("es");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors: { email?: string; password?: string } = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Introduce un email válido";
    if (password.length < 8) errors.password = "Mínimo 8 caracteres";
    setFieldErrors(errors);
  }

  return (
    <DemoGrid>
      <DemoCard
        title="Campos Chakra v3"
        description="Field compuesto con etiquetas, ayuda y errores."
      >
        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="4">
            <Field
              label="Email"
              helperText="Nunca compartiremos tu email."
              errorText={fieldErrors.email}
              invalid={Boolean(fieldErrors.email)}
              required
            >
              <Input
                type="email"
                value={email}
                placeholder="ada@ejemplo.com"
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>

            <Field
              label="Contraseña"
              helperText="Al menos 8 caracteres."
              errorText={fieldErrors.password}
              invalid={Boolean(fieldErrors.password)}
              required
            >
              <Input
                type="password"
                value={password}
                placeholder="••••••••"
                onChange={(event) => setPassword(event.target.value)}
              />
            </Field>

            <Field label="País">
              <NativeSelect.Root>
                <NativeSelect.Field
                  value={country}
                  onChange={(event) => setCountry(event.target.value)}
                >
                  <option value="es">España</option>
                  <option value="mx">México</option>
                  <option value="ar">Argentina</option>
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Field>

            <Flex gap="3" wrap="wrap">
              <Button type="submit" colorPalette="brand">
                <LuLock />
                Validar
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setEmail("");
                  setPassword("");
                  setFieldErrors({});
                }}
              >
                Reiniciar
              </Button>
            </Flex>
          </Stack>
        </form>
      </DemoCard>

      <DemoCard title="Acordeón" description="Secciones desplegables con indicador.">
        <Accordion.Root collapsible defaultValue={["tema"]}>
          {accordionItems.map((item) => (
            <Accordion.Item key={item.value} value={item.value}>
              <Accordion.ItemTrigger>
                <Box flex="1" textAlign="start" fontWeight="medium">
                  {item.title}
                </Box>
                <Accordion.ItemIndicator>
                  <LuChevronDown />
                </Accordion.ItemIndicator>
              </Accordion.ItemTrigger>
              <Accordion.ItemContent>
                <Accordion.ItemBody color="fg.muted" fontSize="sm" lineHeight="1.7">
                  {item.body}
                </Accordion.ItemBody>
              </Accordion.ItemContent>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </DemoCard>

      <DemoCard
        title="Tabs"
        description="Pestañas con navegación por teclado y contenido asociado."
      >
        <Tabs.Root defaultValue="resumen" variant="line" colorPalette="brand">
          <Tabs.List>
            <Tabs.Trigger value="resumen">Resumen</Tabs.Trigger>
            <Tabs.Trigger value="codigo">Código</Tabs.Trigger>
            <Tabs.Trigger value="a11y">Accesibilidad</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="resumen">
            <Text fontSize="sm" color="fg.muted" lineHeight="1.7" pt="3">
              Las pestañas de Chakra UI v3 usan subcomponentes Tabs.Root, Tabs.List, Tabs.Trigger y
              Tabs.Content.
            </Text>
          </Tabs.Content>
          <Tabs.Content value="codigo">
            <Text fontSize="sm" color="fg.muted" lineHeight="1.7" pt="3">
              Cada panel se asocia a su disparador mediante el atributo value y los roles ARIA de
              tablist, tab y tabpanel.
            </Text>
          </Tabs.Content>
          <Tabs.Content value="a11y">
            <Text fontSize="sm" color="fg.muted" lineHeight="1.7" pt="3">
              Puedes cambiar de pestaña con las flechas del teclado y con Inicio o Fin.
            </Text>
          </Tabs.Content>
        </Tabs.Root>
      </DemoCard>

      <DemoCard title="Diseño responsive" description="Grid, Flex y separadores adaptables." wide>
        <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="4">
          {layoutCells.map((cell) => (
            <Box
              key={cell.title}
              rounded="lg"
              borderWidth="1px"
              borderColor="border"
              bg="bg.subtle"
              p="4"
            >
              <Flex align="center" gap="2" mb="2">
                <Box color="brand.fg" aria-hidden="true">
                  <LuCircleCheck />
                </Box>
                <Heading as="h3" size="sm">
                  {cell.title}
                </Heading>
              </Flex>
              <Text fontSize="sm" color="fg.muted" lineHeight="1.6">
                {cell.description}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
        <Separator my="5" />
        <Alert.Root status="neutral" variant="subtle">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Diseño adaptable</Alert.Title>
            <Alert.Description>
              Las columnas pasan de una a dos y cuatro según el ancho disponible, sin scroll
              horizontal.
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      </DemoCard>
    </DemoGrid>
  );
}

const accordionItems = [
  {
    value: "tema",
    title: "¿Cómo funciona el tema?",
    body: "Chakra UI v3 utiliza createSystem y defineConfig con tokens, tokens semánticos y recetas en lugar de extendTheme.",
  },
  {
    value: "emotion",
    title: "¿Por qué sigue estando Emotion?",
    body: "Chakra UI v3 sigue usando Emotion en tiempo de ejecución. El EmotionRegistry con useServerInsertedHTML garantiza que los estilos viajen en el HTML SSR, también con streaming.",
  },
  {
    value: "modo",
    title: "¿Cómo se gestiona el modo de color?",
    body: "next-themes aplica la clase dark o light en el elemento html y Chakra adapta sus tokens semánticos automáticamente.",
  },
];

const layoutCells = [
  { title: "Tokens", description: "Colores, fuentes, radios y espaciados consistentes." },
  { title: "Recetas", description: "Variantes de componentes reutilizables y tipadas." },
  { title: "Accesibilidad", description: "Componentes basados en Ark UI con teclado y ARIA." },
  { title: "Server Components", description: "Compatibilidad con RSC y renderizado en streaming." },
];
