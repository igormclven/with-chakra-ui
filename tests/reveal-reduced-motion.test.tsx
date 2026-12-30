import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AnimationShowcase } from "@/components/showcase/animation-showcase";
import { Reveal } from "@/components/motion/reveal";
import { TestProviders } from "./test-utils";

vi.mock("motion/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("motion/react")>();
  return { ...actual, useReducedMotion: () => true };
});

describe("Reveal with prefers-reduced-motion", () => {
  it("renders an inert wrapper and keeps content visible", () => {
    render(
      <TestProviders>
        <Reveal data-testid="reveal-target">
          <p>Contenido revelado</p>
        </Reveal>
      </TestProviders>,
    );

    expect(screen.getByTestId("reveal-target")).toHaveAttribute("data-motion-disabled", "true");
    expect(screen.getByText("Contenido revelado")).toBeVisible();
  });

  it("keeps the animation showcase content visible", () => {
    render(
      <TestProviders>
        <AnimationShowcase />
      </TestProviders>,
    );

    expect(screen.getByText("Pulsa o pasa el ratón")).toBeVisible();
    expect(screen.getByText("Este aviso entra y sale con AnimatePresence.")).toBeVisible();
  });
});
