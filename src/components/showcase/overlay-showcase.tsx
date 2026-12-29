"use client";

import {
  Button,
  Dialog,
  Drawer,
  Flex,
  Heading,
  Portal,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { LuMenu, LuPanelRight, LuSparkles } from "react-icons/lu";
import { DemoCard, DemoGrid } from "@/components/showcase/demo-card";
import { MenuContent, MenuItem, MenuRoot, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { toaster } from "@/components/ui/toaster";

export function OverlayShowcase() {
  const [dialogAction, setDialogAction] = useState("Sin acciones todavía");
  const [drawerAction, setDrawerAction] = useState("Sin acciones todavía");

  function showToast() {
    toaster.create({
      title: "Cambios guardados",
      description: "La configuración del laboratorio se ha actualizado.",
      type: "success",
      closable: true,
    });
  }

  return (
    <DemoGrid>
      <DemoCard
        title="Dialog"
        description="Modal accesible con título, descripción, cierre y foco gestionado."
      >
        <Flex gap="3" wrap="wrap">
          <Dialog.Root placement="center">
            <Dialog.Trigger asChild>
              <Button colorPalette="brand">
                <LuSparkles />
                Abrir dialog
              </Button>
            </Dialog.Trigger>
            <Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Header>
                    <Dialog.Title>Confirmar acción</Dialog.Title>
                  </Dialog.Header>
                  <Dialog.Body>
                    <Dialog.Description>
                      Este es un dialog de Chakra UI v3 basado en Ark UI. Puedes cerrarlo con Escape
                      o con el botón de cierre.
                    </Dialog.Description>
                  </Dialog.Body>
                  <Dialog.Footer>
                    <Dialog.ActionTrigger asChild>
                      <Button variant="outline">Cancelar</Button>
                    </Dialog.ActionTrigger>
                    <Dialog.ActionTrigger asChild>
                      <Button
                        colorPalette="brand"
                        onClick={() => setDialogAction("Acción confirmada en el dialog")}
                      >
                        Confirmar
                      </Button>
                    </Dialog.ActionTrigger>
                  </Dialog.Footer>
                </Dialog.Content>
              </Dialog.Positioner>
            </Portal>
          </Dialog.Root>

          <Dialog.Root role="alertdialog" placement="center">
            <Dialog.Trigger asChild>
              <Button variant="outline" colorPalette="red">
                Abrir alert dialog
              </Button>
            </Dialog.Trigger>
            <Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Header>
                    <Dialog.Title>¿Eliminar elemento?</Dialog.Title>
                  </Dialog.Header>
                  <Dialog.Body>
                    <Dialog.Description>
                      Esta acción no se puede deshacer. El botón de acción usa colorPalette rojo.
                    </Dialog.Description>
                  </Dialog.Body>
                  <Dialog.Footer>
                    <Dialog.ActionTrigger asChild>
                      <Button variant="outline">Cancelar</Button>
                    </Dialog.ActionTrigger>
                    <Dialog.ActionTrigger asChild>
                      <Button
                        colorPalette="red"
                        onClick={() => setDialogAction("Elemento eliminado")}
                      >
                        Eliminar
                      </Button>
                    </Dialog.ActionTrigger>
                  </Dialog.Footer>
                </Dialog.Content>
              </Dialog.Positioner>
            </Portal>
          </Dialog.Root>
        </Flex>
        <Text as="output" display="block" mt="4" fontSize="sm" color="fg.muted">
          {dialogAction}
        </Text>
      </DemoCard>

      <DemoCard title="Drawer" description="Panel lateral con formulario y cierre por teclado.">
        <Drawer.Root size="md">
          <Drawer.Trigger asChild>
            <Button variant="outline">
              <LuPanelRight />
              Abrir drawer
            </Button>
          </Drawer.Trigger>
          <Portal>
            <Drawer.Backdrop />
            <Drawer.Positioner>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Ajustes rápidos</Drawer.Title>
                </Drawer.Header>
                <Drawer.Body>
                  <Stack gap="4">
                    <Drawer.Description color="fg.muted" fontSize="sm">
                      Los drawers son ideales para paneles secundarios y formularios.
                    </Drawer.Description>
                    <Separator />
                    <Text fontSize="sm" color="fg.muted">
                      Pulsa Escape o el botón lateral para cerrar y devolver el foco al disparador.
                    </Text>
                  </Stack>
                </Drawer.Body>
                <Drawer.Footer>
                  <Drawer.ActionTrigger asChild>
                    <Button variant="outline">Cerrar</Button>
                  </Drawer.ActionTrigger>
                  <Drawer.ActionTrigger asChild>
                    <Button
                      colorPalette="brand"
                      onClick={() => setDrawerAction("Cambios guardados en el drawer")}
                    >
                      Guardar
                    </Button>
                  </Drawer.ActionTrigger>
                </Drawer.Footer>
              </Drawer.Content>
            </Drawer.Positioner>
          </Portal>
        </Drawer.Root>
        <Text as="output" display="block" mt="4" fontSize="sm" color="fg.muted">
          {drawerAction}
        </Text>
      </DemoCard>

      <DemoCard title="Menú" description="Menú desplegable con portales, atajos y separadores.">
        <MenuRoot positioning={{ placement: "bottom-start" }}>
          <MenuTrigger asChild>
            <Button variant="outline">
              <LuMenu />
              Abrir menú
            </Button>
          </MenuTrigger>
          <MenuContent>
            <MenuItem value="perfil">Mi perfil</MenuItem>
            <MenuItem value="ajustes">Ajustes</MenuItem>
            <MenuSeparator />
            <MenuItem value="cerrar" color="fg.error">
              Cerrar sesión
            </MenuItem>
          </MenuContent>
        </MenuRoot>
      </DemoCard>

      <DemoCard title="Toast y feedback" description="Notificaciones efímeras con createToaster.">
        <Stack gap="3" align="flex-start">
          <Button colorPalette="brand" onClick={showToast}>
            <LuSparkles />
            Mostrar toast
          </Button>
          <Text fontSize="sm" color="fg.muted">
            Los toasts se apilan en la esquina inferior derecha y respetan la navegación por
            teclado.
          </Text>
        </Stack>
      </DemoCard>

      <DemoCard
        title="Detalles de accesibilidad"
        description="Comportamiento común de los overlays."
        wide
      >
        <Heading as="h3" size="sm" mb="2">
          Foco y teclado
        </Heading>
        <Text fontSize="sm" color="fg.muted" lineHeight="1.7">
          Dialog, Drawer, Menu y Tooltip están construidos sobre Ark UI. Gestionan roles ARIA,
          trampa de foco, cierre con Escape y restauración del foco al elemento que los abrió.
        </Text>
      </DemoCard>
    </DemoGrid>
  );
}
