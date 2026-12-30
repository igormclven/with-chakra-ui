import { describe, expect, it } from "vitest";
import { createProjectSubmitter, validateProject } from "@/lib/form-schema";

const valid = {
  fullName: "Ada Lovelace",
  email: "ada@ejemplo.com",
  plan: "equipo",
  budget: 1500,
  brief: "Necesitamos un panel de métricas accesible y rápido.",
  accepted: true,
};

function issueMessages(input: unknown) {
  const parsed = validateProject(input);
  if (parsed.success) return {};
  const messages: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    messages[String(issue.path[0])] = issue.message;
  }
  return messages;
}

describe("projectSchema", () => {
  it("accepts a valid payload and trims strings", () => {
    const parsed = validateProject({ ...valid, fullName: "  Ada Lovelace  " });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.fullName).toBe("Ada Lovelace");
    }
  });

  it("reports field-level errors for invalid values", () => {
    const messages = issueMessages({
      fullName: "A",
      email: "no-es-email",
      plan: "otro",
      budget: 100,
      brief: "corto",
      accepted: false,
    });
    expect(messages.fullName).toContain("al menos 2");
    expect(messages.email).toBe("Introduce un email válido");
    expect(messages.budget).toContain("mínimo");
    expect(messages.brief).toContain("20 caracteres");
    expect(messages.accepted).toBe("Debes aceptar los términos");
  });

  it("requires an email and rejects empty input", () => {
    expect(issueMessages({ ...valid, email: "" }).email).toBe("El email es obligatorio");
  });

  it("rejects non-integer and non-numeric budgets", () => {
    expect(issueMessages({ ...valid, budget: 600.5 }).budget).toContain("entero");
    expect(issueMessages({ ...valid, budget: Number.NaN }).budget).toBe(
      "El presupuesto debe ser un número",
    );
  });

  it("wraps async submitters with a result", async () => {
    const submit = createProjectSubmitter(
      async (values) => ({
        ok: true,
        message: `ok ${values.fullName}`,
      }),
      0,
    );
    await expect(submit({ ...valid, plan: "starter" })).resolves.toEqual({
      ok: true,
      message: "ok Ada Lovelace",
    });
  });
});
