import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LabProvider, useLabSettings } from "@/components/lab/lab-provider";
import { DEFAULT_LAB_SETTINGS, LAB_STORAGE_KEY, getLabSnippet } from "@/lib/lab-settings";

function Consumer() {
  const { settings, ready, updateSettings, resetSettings } = useLabSettings();
  return (
    <div>
      <span data-testid="ready">{ready ? "ready" : "loading"}</span>
      <span data-testid="settings">{JSON.stringify(settings)}</span>
      <button type="button" onClick={() => updateSettings({ accent: "teal" })}>
        Cambiar acento
      </button>
      <button type="button" onClick={() => updateSettings({ motion: false })}>
        Cambiar movimiento
      </button>
      <button type="button" onClick={() => updateSettings({ accent: "neon" as never })}>
        Cambiar inválido
      </button>
      <button type="button" onClick={resetSettings}>
        Restablecer
      </button>
    </div>
  );
}

describe("LabProvider", () => {
  it("restores valid settings from localStorage after mount", async () => {
    const stored = { accent: "teal", radius: "sm", density: "compact", motion: false };
    window.localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify(stored));

    render(
      <LabProvider>
        <Consumer />
      </LabProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("ready");
    });
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(stored);
  });

  it("ignores invalid stored settings and repairs the stored value", async () => {
    window.localStorage.setItem(LAB_STORAGE_KEY, JSON.stringify({ accent: "neon" }));

    render(
      <LabProvider>
        <Consumer />
      </LabProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("ready");
    });
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual(
        DEFAULT_LAB_SETTINGS,
      );
    });
  });

  it("persists updates and ignores invalid patch values", async () => {
    const user = userEvent.setup();
    render(
      <LabProvider>
        <Consumer />
      </LabProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("ready");
    });

    await user.click(screen.getByRole("button", { name: "Cambiar acento" }));
    await user.click(screen.getByRole("button", { name: "Cambiar movimiento" }));
    await user.click(screen.getByRole("button", { name: "Cambiar inválido" }));

    await waitFor(() => {
      expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual({
        ...DEFAULT_LAB_SETTINGS,
        accent: "teal",
        motion: false,
      });
    });
    expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual({
      ...DEFAULT_LAB_SETTINGS,
      accent: "teal",
      motion: false,
    });
    expect(getLabSnippet({ ...DEFAULT_LAB_SETTINGS, accent: "teal" })).toContain(
      'colorPalette="teal"',
    );
  });

  it("resets settings to defaults", async () => {
    const user = userEvent.setup();
    render(
      <LabProvider>
        <Consumer />
      </LabProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("ready");
    });

    await user.click(screen.getByRole("button", { name: "Cambiar acento" }));
    await user.click(screen.getByRole("button", { name: "Cambiar movimiento" }));
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).not.toEqual(
      DEFAULT_LAB_SETTINGS,
    );

    await user.click(screen.getByRole("button", { name: "Restablecer" }));
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );
    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(LAB_STORAGE_KEY) ?? "{}")).toEqual(
        DEFAULT_LAB_SETTINGS,
      );
    });
  });

  it("keeps working when storage throws", async () => {
    const getItemSpy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });
    const setItemSpy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage full");
    });
    const removeItemSpy = vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("storage unavailable");
    });

    const user = userEvent.setup();
    render(
      <LabProvider>
        <Consumer />
      </LabProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("ready")).toHaveTextContent("ready");
    });
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );

    await user.click(screen.getByRole("button", { name: "Cambiar acento" }));
    await user.click(screen.getByRole("button", { name: "Restablecer" }));
    expect(JSON.parse(screen.getByTestId("settings").textContent ?? "{}")).toEqual(
      DEFAULT_LAB_SETTINGS,
    );

    getItemSpy.mockRestore();
    setItemSpy.mockRestore();
    removeItemSpy.mockRestore();
  });

  it("throws when used outside LabProvider", () => {
    expect(() => render(<Consumer />)).toThrow("useLabSettings debe usarse dentro de LabProvider");
  });
});
