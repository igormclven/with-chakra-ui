import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Playground } from "@/components/playground/playground";
import { LAB_STORAGE_KEY } from "@/lib/lab-settings";
import { TestProviders } from "./test-utils";

afterEach(() => {
  vi.restoreAllMocks();
});

function renderPlayground() {
  return render(
    <TestProviders>
      <Playground />
    </TestProviders>,
  );
}

function getSnippet(container: HTMLElement) {
  return container.querySelector("pre code")?.textContent ?? "";
}

describe("Playground", () => {
  it("updates preview, snippet, and persisted settings", async () => {
    const user = userEvent.setup();
    const { container } = renderPlayground();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Rosa" })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Rosa" }));
    expect(screen.getByRole("button", { name: "Rosa" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("paleta: pink")).toBeInTheDocument();
    expect(getSnippet(container)).toContain('colorPalette="pink"');

    await user.click(screen.getByRole("button", { name: "Grande" }));
    expect(getSnippet(container)).toContain('rounded="xl"');

    await user.click(screen.getByRole("button", { name: "Compacta" }));
    expect(screen.getByRole("heading", { name: "Vista compacta" })).toBeInTheDocument();
    expect(getSnippet(container)).toContain('p="4"');

    await user.click(screen.getByRole("button", { name: "Animaciones activas" }));
    expect(screen.getByRole("button", { name: "Animaciones desactivadas" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(getSnippet(container)).toContain('data-motion="off"');

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual({
        accent: "pink",
        radius: "xl",
        density: "compact",
        motion: false,
      });
    });
  });

  it("restores persisted settings after mounting", async () => {
    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({ accent: "teal", radius: "sm", density: "compact", motion: false }),
    );
    const { container } = renderPlayground();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Turquesa" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
    expect(screen.getByRole("button", { name: "Animaciones desactivadas" })).toBeInTheDocument();
    expect(getSnippet(container)).toContain('colorPalette="teal"');
    expect(getSnippet(container)).toContain('rounded="sm"');
    expect(getSnippet(container)).toContain('data-motion="off"');
  });

  it("resets every setting to defaults", async () => {
    window.localStorage.setItem(
      LAB_STORAGE_KEY,
      JSON.stringify({ accent: "blue", radius: "xl", density: "compact", motion: false }),
    );
    const user = userEvent.setup();
    const { container } = renderPlayground();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Azul" })).toHaveAttribute("aria-pressed", "true");
    });

    await user.click(screen.getByRole("button", { name: "Restablecer" }));

    expect(screen.getByRole("button", { name: "Violeta" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Animaciones activas" })).toBeInTheDocument();
    expect(getSnippet(container)).toContain('colorPalette="purple"');
    expect(getSnippet(container)).toContain('rounded="md"');
    expect(getSnippet(container)).toContain('p="6"');

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual({
        accent: "purple",
        radius: "md",
        density: "comfortable",
        motion: true,
      });
    });
  });

  it("copies the snippet and reports clipboard errors", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderPlayground();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Rosa" })).toBeInTheDocument();
    });
    await user.click(screen.getByRole("button", { name: "Rosa" }));
    await waitFor(() => {
      expect(screen.getByText("paleta: pink")).toBeInTheDocument();
    });
    fireEvent.click(screen.getByRole("button", { name: /^Copi/ }));

    await waitFor(() => {
      expect(screen.getByText("Snippet copiado al portapapeles.")).toBeInTheDocument();
    });
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('colorPalette="pink"'));

    writeText.mockRejectedValueOnce(new Error("denied"));
    fireEvent.click(screen.getByRole("button", { name: /^Copi/ }));

    await waitFor(() => {
      expect(
        screen.getByText("No se pudo copiar al portapapeles. Selecciona el texto manualmente."),
      ).toBeInTheDocument();
    });
  });

  it("changes the color mode via next-themes", async () => {
    const user = userEvent.setup();
    renderPlayground();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Oscuro" })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Oscuro" }));

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Oscuro" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    await user.click(screen.getByRole("button", { name: "Claro" }));
    await waitFor(() => {
      expect(document.documentElement.classList.contains("light")).toBe(true);
    });
  });
});
