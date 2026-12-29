import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ComponentShowcase } from "@/components/showcase/component-showcase";
import { FormAndLayoutShowcase } from "@/components/showcase/form-and-layout-showcase";
import { OverlayShowcase } from "@/components/showcase/overlay-showcase";
import { Toaster } from "@/components/ui/toaster";
import { TestProviders } from "./test-utils";

describe("ComponentShowcase", () => {
  it("validates the form and shows a success state", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <ComponentShowcase />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Enviar" }));
    expect(screen.getByText("Escribe al menos 2 caracteres")).toBeInTheDocument();
    expect(screen.getByText("Introduce un email válido")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Ada Lovelace"), "Ada Lovelace");
    await user.type(screen.getByPlaceholderText("ada@ejemplo.com"), "ada@ejemplo.com");
    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(await screen.findByText("Formulario enviado")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Ada Lovelace")).toHaveValue("");
    expect(screen.getByPlaceholderText("ada@ejemplo.com")).toHaveValue("");
  });

  it("toggles checkboxes and updates the live summary", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <ComponentShowcase />
      </TestProviders>,
    );

    expect(screen.getByText(/Notificaciones: activadas/)).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "Recibir notificaciones" }));
    expect(screen.getByText(/Notificaciones: desactivadas/)).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "Resumen semanal" }));
    expect(screen.getByText(/Resumen: activado/)).toBeInTheDocument();
  });
});

describe("FormAndLayoutShowcase", () => {
  it("validates fields and clears errors when valid", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <FormAndLayoutShowcase />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Validar" }));
    expect(screen.getByText("Introduce un email válido")).toBeInTheDocument();
    expect(screen.getByText("Mínimo 8 caracteres")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("ada@ejemplo.com"), "ada@ejemplo.com");
    await user.type(screen.getByPlaceholderText("••••••••"), "secreto123");
    await user.click(screen.getByRole("button", { name: "Validar" }));

    await waitFor(() => {
      expect(screen.queryByText("Introduce un email válido")).not.toBeInTheDocument();
      expect(screen.queryByText("Mínimo 8 caracteres")).not.toBeInTheDocument();
    });
  });

  it("expands and collapses accordion items", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <FormAndLayoutShowcase />
      </TestProviders>,
    );

    const trigger = screen.getByRole("button", { name: "¿Por qué sigue estando Emotion?" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });
});

describe("OverlayShowcase", () => {
  it("opens and confirms a dialog", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <OverlayShowcase />
        <Toaster />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir dialog" }));
    const dialog = await screen.findByRole("dialog", { name: "Confirmar acción" });
    expect(within(dialog).getByText(/basado en Ark UI/)).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Confirmar" }));
    await waitFor(() => {
      expect(screen.getByText("Acción confirmada en el dialog")).toBeInTheDocument();
    });
    expect(within(dialog).getByText(/basado en Ark UI/)).toBeInTheDocument();
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Abrir dialog" })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });
  });

  it("opens an alert dialog and confirms the destructive action", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <OverlayShowcase />
        <Toaster />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir alert dialog" }));
    const dialog = await screen.findByRole("alertdialog", { name: "¿Eliminar elemento?" });
    await user.click(within(dialog).getByRole("button", { name: "Eliminar" }));
    await waitFor(() => {
      expect(screen.getByText("Elemento eliminado")).toBeInTheDocument();
    });
  });

  it("opens a drawer and saves changes", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <OverlayShowcase />
        <Toaster />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir drawer" }));
    const drawer = await screen.findByRole("dialog", { name: "Ajustes rápidos" });
    await user.click(within(drawer).getByRole("button", { name: "Guardar" }));
    await waitFor(() => {
      expect(screen.getByText("Cambios guardados en el drawer")).toBeInTheDocument();
    });
  });

  it("opens the menu and shows items", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <OverlayShowcase />
        <Toaster />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Abrir menú" }));
    expect(await screen.findByRole("menuitem", { name: "Mi perfil" })).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "Ajustes" })).toBeInTheDocument();
  });

  it("creates a toast notification", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <OverlayShowcase />
        <Toaster />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "Mostrar toast" }));
    expect(await screen.findByText("Cambios guardados")).toBeInTheDocument();
  });
});
