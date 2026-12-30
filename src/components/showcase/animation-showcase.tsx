"use client";

import { Badge, Box, Button, Flex, Heading, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { LuMinus, LuPlus } from "react-icons/lu";
import { useLabSettings } from "@/components/lab/lab-provider";
import { Reveal } from "@/components/motion/reveal";
import { DemoCard, DemoGrid } from "@/components/showcase/demo-card";

const items = [
  { id: "diseno", title: "Sistema de diseño", detail: "Tokens, recetas y componentes base." },
  { id: "accesibilidad", title: "Accesibilidad", detail: "Foco visible, roles y contraste." },
  { id: "rendimiento", title: "Rendimiento", detail: "Server Components y streaming." },
];

function StaggerDemo() {
  const prefersReduced = useReducedMotion();
  const { settings } = useLabSettings();
  const animated = !prefersReduced && settings.motion;

  const Wrapper = animated ? motion.div : "div";

  return (
    <Stack gap="3" data-testid="stagger-demo">
      {items.map((item, index) => (
        <Wrapper
          key={item.id}
          initial={animated ? { opacity: 0, x: -16 } : undefined}
          whileInView={animated ? { opacity: 1, x: 0 } : undefined}
          viewport={animated ? { once: true, amount: 0.4 } : undefined}
          transition={animated ? { duration: 0.35, delay: index * 0.08 } : undefined}
        >
          <Box rounded="lg" borderWidth="1px" borderColor="border" p="4">
            <Text fontWeight="semibold">{item.title}</Text>
            <Text fontSize="sm" color="fg.muted">
              {item.detail}
            </Text>
          </Box>
        </Wrapper>
      ))}
    </Stack>
  );
}

function HoverPressDemo() {
  const prefersReduced = useReducedMotion();
  const { settings } = useLabSettings();
  const animated = !prefersReduced && settings.motion;

  const Wrapper = animated ? motion.div : "div";

  return (
    <Flex gap="4" wrap="wrap" align="center">
      <Wrapper
        whileHover={animated ? { scale: 1.04 } : undefined}
        whileTap={animated ? { scale: 0.96 } : undefined}
        transition={animated ? { type: "spring", stiffness: 400, damping: 20 } : undefined}
      >
        <Button colorPalette="brand">Pulsa o pasa el ratón</Button>
      </Wrapper>
      <Badge variant="subtle" colorPalette="teal" size="lg">
        {animated ? "Movimiento activo" : "Movimiento reducido"}
      </Badge>
    </Flex>
  );
}

function NoticeBox() {
  return (
    <Box
      rounded="lg"
      borderWidth="1px"
      borderColor="brand.emphasized"
      bg="brand.subtle"
      color="brand.fg"
      px="4"
      py="3"
    >
      <Text fontSize="sm">Este aviso entra y sale con AnimatePresence.</Text>
    </Box>
  );
}

function PresenceDemo() {
  const prefersReduced = useReducedMotion();
  const { settings } = useLabSettings();
  const animated = !prefersReduced && settings.motion;
  const [open, setOpen] = useState(true);

  return (
    <Stack gap="3" align="start">
      <Button size="sm" variant="outline" onClick={() => setOpen((value) => !value)}>
        {open ? <LuMinus /> : <LuPlus />}
        {open ? "Ocultar aviso" : "Mostrar aviso"}
      </Button>
      <AnimatePresence initial={false}>
        {open ? (
          animated ? (
            <motion.div
              key="notice"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: "hidden" }}
            >
              <NoticeBox />
            </motion.div>
          ) : (
            <div key="notice">
              <NoticeBox />
            </div>
          )
        ) : null}
      </AnimatePresence>
    </Stack>
  );
}

export function AnimationShowcase() {
  const { settings } = useLabSettings();

  return (
    <Stack gap="6">
      <DemoGrid>
        <DemoCard
          title="Reveal"
          description="El contenido aparece al entrar en viewport; se renderiza inerte si el movimiento está desactivado o prefers-reduced-motion está activo."
        >
          <Reveal data-testid="reveal-demo">
            <Box rounded="lg" borderWidth="1px" borderColor="border" p="4">
              <Heading size="sm" mb="1">
                Aparece con suavidad
              </Heading>
              <Text fontSize="sm" color="fg.muted">
                Desplázate o recarga para volver a ver la transición.
              </Text>
            </Box>
          </Reveal>
        </DemoCard>

        <DemoCard
          title="Escalonado"
          description="Elementos con retardo incremental; sin animación quedan visibles desde el primer render."
        >
          <StaggerDemo />
        </DemoCard>

        <DemoCard
          title="Hover y pulsación"
          description="Mientras el puntero está encima y al pulsar, con muelle de Motion."
        >
          <HoverPressDemo />
        </DemoCard>

        <DemoCard
          title="Presencia"
          description="AnimatePresence anima la entrada y salida del bloque."
        >
          <PresenceDemo />
        </DemoCard>
      </DemoGrid>

      <SimpleGrid columns={{ base: 1, sm: 3 }} gap="4">
        {items.map((item) => (
          <Reveal key={item.id} delay={0.05}>
            <Box rounded="xl" borderWidth="1px" borderColor="border" bg="bg.panel" p="4">
              <Text fontSize="sm" fontWeight="bold" color="fg.muted">
                {item.title}
              </Text>
              <Text fontSize="sm" color="fg.muted">
                {item.detail}
              </Text>
            </Box>
          </Reveal>
        ))}
      </SimpleGrid>

      <Text fontSize="sm" color="fg.muted" data-testid="motion-state">
        Movimiento del laboratorio: {settings.motion ? "activado" : "desactivado"}.
      </Text>
    </Stack>
  );
}
