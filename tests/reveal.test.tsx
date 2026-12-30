import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnimationShowcase } from "@/components/showcase/animation-showcase";
import { Reveal } from "@/components/motion/reveal";
import { useLabSettings } from "@/components/lab/lab-provider";
import { TestProviders } from "./test-utils";

function MotionToggle() {
  const { settings, updateSettings } = useLabSettings();
  return (
    <button type="button" onClick={() => updateSettings({ motion: !settings.motion })}>
      alternar movimiento
    </button>
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Reveal", () => {
  it("renders content visible when motion is disabled in the lab", () => {
    render(
      <TestProviders>
        <Reveal data-testid="reveal-target">
          <p>Contenido revelado</p>
        </Reveal>
      </TestProviders>,
    );

    const wrapper = screen.getByTestId("reveal-target");
    expect(wrapper).toHaveAttribute("data-motion-disabled", "false");
    expect(screen.getByText("Contenido revelado")).toBeVisible();
  });

  it("turns motion off when the lab toggle changes", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <MotionToggle />
        <Reveal data-testid="reveal-target">
          <p>Contenido revelado</p>
        </Reveal>
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: "alternar movimiento" }));
    await waitFor(() => {
      expect(screen.getByTestId("reveal-target")).toHaveAttribute("data-motion-disabled", "true");
    });
  });
});

describe("AnimationShowcase", () => {
  it("keeps all animated content visible without motion", () => {
    render(
      <TestProviders>
        <AnimationShowcase />
      </TestProviders>,
    );

    expect(screen.getAllByText("Sistema de diseño").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Accesibilidad").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Rendimiento").length).toBeGreaterThan(0);
    expect(screen.getByText("Pulsa o pasa el ratón")).toBeVisible();
    expect(screen.getByText("Este aviso entra y sale con AnimatePresence.")).toBeVisible();
    expect(screen.getByTestId("motion-state")).toHaveTextContent(
      "Movimiento del laboratorio: activado.",
    );
  });

  it("toggles the presence notice", async () => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <AnimationShowcase />
      </TestProviders>,
    );

    await user.click(screen.getByRole("button", { name: /Ocultar aviso/ }));
    await waitFor(() => {
      expect(
        screen.queryByText("Este aviso entra y sale con AnimatePresence."),
      ).not.toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Mostrar aviso/ }));
    expect(await screen.findByText("Este aviso entra y sale con AnimatePresence.")).toBeVisible();
  });
});
