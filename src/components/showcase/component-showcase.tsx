"use client";

import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Clipboard,
  Flex,
  IconButton,
  Input,
  Kbd,
  Link as ChakraLink,
  List,
  Progress,
  Separator,
  Skeleton,
  Spinner,
  Stack,
  Stat,
  Table,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import {
  LuArrowUpRight,
  LuCheck,
  LuCircleAlert,
  LuClipboard,
  LuHeart,
  LuInfo,
  LuPlus,
  LuTrash2,
} from "react-icons/lu";
import { DemoCard, DemoGrid } from "@/components/showcase/demo-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Radio, RadioGroup } from "@/components/ui/radio";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Tooltip } from "@/components/ui/tooltip";

const tableRows = [
  { name: "Ana López", role: "Diseño", status: "Activa", score: 92 },
  { name: "Bruno Díaz", role: "Frontend", status: "Activo", score: 87 },
  { name: "Carla Ruiz", role: "Producto", status: "Invitada", score: 74 },
];

export function ComponentShowcase() {
  const [isLoading, setIsLoading] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [digest, setDigest] = useState(false);
  const [plan, setPlan] = useState("equipo");
  const [volume, setVolume] = useState([60]);
  const [liked, setLiked] = useState(false);
  const [progress, setProgress] = useState(40);

  const nameError = submitted && formName.trim().length < 2 ? "Escribe al menos 2 caracteres" : "";
  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail) ? "Introduce un email válido" : "";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setFormSuccess(false);
    if (formName.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail)) {
      setSubmitted(false);
      setFormSuccess(true);
      setFormName("");
      setFormEmail("");
    }
  }

  return (
    <DemoGrid>
      <DemoCard title="Botones" description="Variantes, tamaños, iconos, carga y deshabilitado.">
        <Flex gap="3" flexWrap="wrap" align="center" mb="4">
          <Button colorPalette="brand">Primario</Button>
          <Button variant="outline">Contorno</Button>
          <Button variant="subtle" colorPalette="teal">
            Sutil
          </Button>
          <Button variant="ghost">Fantasma</Button>
          <Button variant="surface">Superficie</Button>
        </Flex>
        <Flex gap="3" flexWrap="wrap" align="center" mb="4">
          <Button size="sm">
            <LuPlus />
            Pequeño
          </Button>
          <Button size="md">Mediano</Button>
          <Button size="lg">Grande</Button>
          <IconButton aria-label="Me gusta" variant="outline" onClick={() => setLiked(!liked)}>
            <LuHeart fill={liked ? "currentColor" : "none"} />
          </IconButton>
        </Flex>
        <Flex gap="3" flexWrap="wrap" align="center">
          <Button loading={isLoading} onClick={() => setIsLoading(true)}>
            {isLoading ? "Cargando" : "Simular carga"}
          </Button>
          <Button disabled>Deshabilitado</Button>
          <Button
            onClick={() => {
              setIsLoading(false);
              setProgress((value) => (value >= 100 ? 0 : value + 20));
            }}
          >
            Avanzar progreso
          </Button>
        </Flex>
      </DemoCard>

      <DemoCard
        title="Formulario"
        description="Fields con etiquetas, ayuda y validación accesible."
      >
        <form onSubmit={handleSubmit} noValidate>
          <Stack gap="4">
            <Field
              label="Nombre"
              helperText="Se muestra en tu perfil público."
              errorText={nameError}
              invalid={Boolean(nameError)}
              required
            >
              <Input
                id="showcase-name"
                name="name"
                value={formName}
                onChange={(event) => setFormName(event.target.value)}
                placeholder="Ada Lovelace"
              />
            </Field>

            <Field label="Email" errorText={emailError} invalid={Boolean(emailError)} required>
              <Input
                id="showcase-email"
                name="email"
                type="email"
                value={formEmail}
                onChange={(event) => setFormEmail(event.target.value)}
                placeholder="ada@ejemplo.com"
              />
            </Field>

            <Checkbox
              checked={notifications}
              onCheckedChange={(details) => setNotifications(Boolean(details.checked))}
            >
              Recibir notificaciones
            </Checkbox>
            <Checkbox
              checked={digest}
              onCheckedChange={(details) => setDigest(Boolean(details.checked))}
            >
              Resumen semanal
            </Checkbox>

            <Flex gap="3" flexWrap="wrap">
              <Button type="submit" colorPalette="brand">
                Enviar
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFormName("");
                  setFormEmail("");
                  setSubmitted(false);
                  setFormSuccess(false);
                }}
              >
                Limpiar
              </Button>
            </Flex>
            {formSuccess ? (
              <Alert.Root status="success" aria-live="polite">
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>Formulario enviado</Alert.Title>
                  <Alert.Description>Los datos de ejemplo son válidos.</Alert.Description>
                </Alert.Content>
              </Alert.Root>
            ) : null}
            <Text fontSize="sm" color="fg.muted" aria-live="polite">
              Notificaciones: {notifications ? "activadas" : "desactivadas"} · Resumen:{" "}
              {digest ? "activado" : "desactivado"}
            </Text>
          </Stack>
        </form>
      </DemoCard>

      <DemoCard title="Selección y ajustes" description="Radio group, switch y slider controlados.">
        <Stack gap="5">
          <RadioGroup
            aria-label="Plan"
            value={plan}
            onValueChange={(details) => setPlan(details.value ?? "equipo")}
          >
            <Stack gap="2.5">
              <Radio value="personal">Personal</Radio>
              <Radio value="equipo">Equipo</Radio>
              <Radio value="empresa">Empresa</Radio>
            </Stack>
          </RadioGroup>

          <Separator />

          <Switch
            checked={notifications}
            onCheckedChange={(details) => setNotifications(Boolean(details.checked))}
          >
            Notificaciones push
          </Switch>

          <Box>
            <Text fontSize="sm" fontWeight="medium" mb="2">
              Volumen: {volume[0]}%
            </Text>
            <Slider
              value={volume}
              onValueChange={(details) => setVolume(details.value)}
              min={0}
              max={100}
              step={10}
              aria-label={["Volumen"]}
            />
          </Box>
        </Stack>
      </DemoCard>

      <DemoCard
        title="Feedback y estado"
        description="Alertas, badges, avatares, progreso y skeletons."
      >
        <Stack gap="4">
          <Alert.Root status="info">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Información</Alert.Title>
              <Alert.Description>Los cambios se guardan automáticamente.</Alert.Description>
            </Alert.Content>
          </Alert.Root>

          <Alert.Root status="success">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Todo listo</Alert.Title>
              <Alert.Description>La configuración se ha aplicado correctamente.</Alert.Description>
            </Alert.Content>
          </Alert.Root>

          <Alert.Root status="warning">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Atención</Alert.Title>
              <Alert.Description>Revisa los campos antes de continuar.</Alert.Description>
            </Alert.Content>
          </Alert.Root>

          <Flex gap="3" flexWrap="wrap" align="center">
            <Badge colorPalette="brand">Nuevo</Badge>
            <Badge colorPalette="green" variant="subtle">
              Activo
            </Badge>
            <Badge colorPalette="orange" variant="outline">
              Pendiente
            </Badge>
            <Avatar.Root size="sm" colorPalette="brand">
              <Avatar.Fallback name="Ada Lovelace" />
            </Avatar.Root>
          </Flex>

          <Box>
            <Flex justify="space-between" mb="2" fontSize="sm">
              <Text>Progreso</Text>
              <Text fontFamily="mono">{progress}%</Text>
            </Flex>
            <Progress.Root value={progress} colorPalette="brand" size="sm">
              <Progress.Track>
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </Box>

          <Stack gap="2" aria-hidden="true">
            <Skeleton height="5" width="70%" rounded="md" />
            <Skeleton height="5" width="45%" rounded="md" />
          </Stack>
        </Stack>
      </DemoCard>

      <DemoCard title="Tarjeta compuesta" description="Composición con Card, List y acciones.">
        <Card.Root rounded="lg" borderColor="border" bg="bg.subtle">
          <Card.Header>
            <Flex align="center" justify="space-between" gap="3">
              <Box>
                <Card.Title>Plan Equipo</Card.Title>
                <Card.Description>Para proyectos colaborativos.</Card.Description>
              </Box>
              <Badge colorPalette="brand" variant="solid">
                Popular
              </Badge>
            </Flex>
          </Card.Header>
          <Card.Body>
            <List.Root gap="2.5" fontSize="sm">
              <List.Item>
                <List.Indicator as={LuCheck} color="brand.fg" />5 miembros incluidos
              </List.Item>
              <List.Item>
                <List.Indicator as={LuCheck} color="brand.fg" />
                Historial de cambios
              </List.Item>
              <List.Item>
                <List.Indicator as={LuCheck} color="brand.fg" />
                Soporte prioritario
              </List.Item>
            </List.Root>
          </Card.Body>
          <Card.Footer>
            <Button width="full" colorPalette="brand">
              Elegir plan
            </Button>
          </Card.Footer>
        </Card.Root>
      </DemoCard>

      <DemoCard title="Tabla y estadísticas" description="Datos tabulares responsivos y Stat.">
        <Stack gap="5">
          <Flex gap="4" wrap="wrap">
            <Stat.Root>
              <Stat.Label>Usuarios</Stat.Label>
              <Stat.ValueText>1.248</Stat.ValueText>
              <Stat.HelpText>
                <Stat.UpIndicator />
                12% este mes
              </Stat.HelpText>
            </Stat.Root>
            <Stat.Root>
              <Stat.Label>Conversión</Stat.Label>
              <Stat.ValueText>4,8%</Stat.ValueText>
              <Stat.HelpText>Estable</Stat.HelpText>
            </Stat.Root>
          </Flex>

          <Table.ScrollArea borderWidth="1px" rounded="md" borderColor="border">
            <Table.Root size="sm" variant="line" interactive>
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>Nombre</Table.ColumnHeader>
                  <Table.ColumnHeader>Rol</Table.ColumnHeader>
                  <Table.ColumnHeader>Estado</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="end">Puntuación</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {tableRows.map((row) => (
                  <Table.Row key={row.name}>
                    <Table.Cell fontWeight="medium">{row.name}</Table.Cell>
                    <Table.Cell>{row.role}</Table.Cell>
                    <Table.Cell>
                      <Badge
                        variant="subtle"
                        colorPalette={row.status === "Invitada" ? "orange" : "green"}
                      >
                        {row.status}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell textAlign="end" fontFamily="mono">
                      {row.score}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>
        </Stack>
      </DemoCard>

      <DemoCard
        title="Menú, tooltip y portapapeles"
        description="Componentes compuestos y acciones contextuales."
      >
        <Stack gap="5">
          <Flex gap="3" flexWrap="wrap" align="center">
            <Tooltip content="Copiar enlace" showArrow>
              <IconButton aria-label="Copiar enlace" variant="outline">
                <LuClipboard />
              </IconButton>
            </Tooltip>
            <Tooltip content="Más información" showArrow>
              <IconButton aria-label="Información" variant="ghost">
                <LuInfo />
              </IconButton>
            </Tooltip>
            <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
          </Flex>

          <Clipboard.Root value="https://github.com/igormclven/with-chakra-ui">
            <Clipboard.Label>Enlace del repositorio</Clipboard.Label>
            <Flex gap="2" mt="1.5">
              <Clipboard.Input asChild>
                <Input readOnly fontFamily="mono" fontSize="sm" />
              </Clipboard.Input>
              <Clipboard.Trigger asChild>
                <Button variant="outline" size="sm">
                  <Clipboard.Indicator copied={<LuCheck />}>
                    <LuClipboard />
                  </Clipboard.Indicator>
                  Copiar
                </Button>
              </Clipboard.Trigger>
            </Flex>
          </Clipboard.Root>
        </Stack>
      </DemoCard>

      <DemoCard
        title="Enlaces y números"
        description="Enlaces externos, Kbd y ventana emergente."
        wide
      >
        <Flex gap="4" flexWrap="wrap" align="center" justify="space-between">
          <Flex gap="4" flexWrap="wrap" align="center">
            <ChakraLink
              href="https://chakra-ui.com"
              target="_blank"
              rel="noopener noreferrer"
              color="brand.fg"
              fontWeight="medium"
              display="inline-flex"
              alignItems="center"
              gap="1"
            >
              Documentación de Chakra UI
              <LuArrowUpRight aria-hidden="true" />
            </ChakraLink>
            <Separator orientation="vertical" height="6" />
            <Flex align="center" gap="2" fontSize="sm" color="fg.muted">
              <Spinner size="sm" />
              Cargando datos…
            </Flex>
          </Flex>
          <Flex gap="2" flexWrap="wrap" align="center">
            <Button size="sm" variant="subtle" colorPalette="red">
              <LuTrash2 />
              Eliminar
            </Button>
            <Button size="sm" variant="outline">
              <LuCircleAlert />
              Reportar
            </Button>
          </Flex>
        </Flex>
      </DemoCard>
    </DemoGrid>
  );
}
