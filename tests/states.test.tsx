import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RouteError, RouteLoading } from "@/components/states";
import { TestProviders } from "./test-utils";

describe("route states", () => {
  it("renders a loading skeleton", () => {
    render(
      <TestProviders>
        <RouteLoading />
      </TestProviders>,
    );
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it("renders an error state and retries", async () => {
    const reset = vi.fn();
    const user = userEvent.setup();

    render(
      <TestProviders>
        <RouteError reset={reset} digest="abc123" />
      </TestProviders>,
    );

    expect(
      screen.getByRole("heading", { name: "No se pudo cargar esta sección" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Referencia: abc123")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(reset).toHaveBeenCalledOnce();
  });
});
