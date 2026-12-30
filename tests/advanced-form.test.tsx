import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AdvancedFormShowcase } from "@/components/showcase/advanced-form-showcase";
import { TestProviders } from "./test-utils";

function renderForm(onSubmit?: Parameters<typeof AdvancedFormShowcase>[0]["onSubmit"]) {
  return render(
    <TestProviders>
      <AdvancedFormShowcase onSubmit={onSubmit} />
    </TestProviders>,
  );
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/Nombre completo/), "Ada Lovelace");
  await user.type(screen.getByLabelText(/Email/), "ada@ejemplo.com");
  await user.selectOptions(screen.getByLabelText(/Plan/), "starter");
  const budget = screen.getByLabelText(/Presupuesto/);
  await user.clear(budget);
  await user.type(budget, "2000");
  await user.type(
    screen.getByLabelText(/Resumen del proyecto/),
    "Necesitamos un panel de métricas accesible y rápido.",
  );
  await user.click(screen.getByRole("checkbox", { name: /Acepto los términos/ }));
}

describe("AdvancedFormShowcase", () => {
  it("shows validation errors and clears them when valid", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async () => ({ ok: true, message: "ok" }));
    renderForm(onSubmit);

    await user.click(screen.getByRole("button", { name: /Enviar solicitud/ }));

    expect(await screen.findByText("El nombre debe tener al menos 2 caracteres")).toBeVisible();
    expect(screen.getByText("El email es obligatorio")).toBeVisible();
    expect(screen.getByText("Cuenta al menos 20 caracteres sobre el proyecto")).toBeVisible();
    expect(screen.getByText("Debes aceptar los términos")).toBeVisible();
    expect(onSubmit).not.toHaveBeenCalled();

    await fillValidForm(user);
    await waitFor(() => {
      expect(screen.queryByText("El email es obligatorio")).not.toBeInTheDocument();
    });
  });

  it("submits valid values, shows success and resets", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async (values) => ({
      ok: true,
      message: `Solicitud recibida para ${values.fullName} (Starter).`,
    }));
    renderForm(onSubmit);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar solicitud/ }));

    expect(await screen.findByText("Formulario enviado")).toBeVisible();
    expect(screen.getByText("Solicitud recibida para Ada Lovelace (Starter).")).toBeVisible();
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: "Ada Lovelace",
        email: "ada@ejemplo.com",
        plan: "starter",
        budget: 2000,
        accepted: true,
      }),
    );
    expect(screen.getByLabelText(/Nombre completo/)).toHaveValue("");
    expect(screen.getByRole("checkbox", { name: /Acepto los términos/ })).not.toBeChecked();
  });

  it("maps server field errors back to the form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async () => ({
      ok: false,
      message: "El servidor rechazó la solicitud.",
      fieldErrors: { email: "Este email está en la lista de bloqueo" },
    }));
    renderForm(onSubmit);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar solicitud/ }));

    expect(await screen.findByText("Error de envío")).toBeVisible();
    expect(screen.getByText("Este email está en la lista de bloqueo")).toBeVisible();
    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByLabelText(/Nombre completo/)).toHaveValue("Ada Lovelace");
  });

  it("shows a generic error when the request throws", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(async () => {
      throw new Error("network");
    });
    renderForm(onSubmit);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /Enviar solicitud/ }));

    expect(
      await screen.findByText("No se pudo enviar el formulario. Inténtalo de nuevo."),
    ).toBeVisible();
  });
});
