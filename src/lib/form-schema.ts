import { z } from "zod";

export const PROJECT_PLANS = ["starter", "equipo", "empresa"] as const;
export type ProjectPlan = (typeof PROJECT_PLANS)[number];

export const projectSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(80, "El nombre no puede superar 80 caracteres"),
  email: z
    .string()
    .trim()
    .min(1, "El email es obligatorio")
    .pipe(z.email("Introduce un email válido")),
  plan: z.enum(PROJECT_PLANS, { message: "Selecciona un plan" }),
  budget: z
    .number({ message: "El presupuesto debe ser un número" })
    .int("El presupuesto debe ser un número entero")
    .min(500, "El presupuesto mínimo es 500")
    .max(100_000, "El presupuesto máximo es 100000"),
  brief: z
    .string()
    .trim()
    .min(20, "Cuenta al menos 20 caracteres sobre el proyecto")
    .max(600, "El resumen no puede superar 600 caracteres"),
  accepted: z.boolean().refine((value) => value, { message: "Debes aceptar los términos" }),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

export interface SubmitResult {
  ok: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ProjectFormValues, string>>;
}

export function validateProject(values: unknown) {
  return projectSchema.safeParse(values);
}

export function createProjectSubmitter(
  handler: (values: ProjectFormValues) => Promise<SubmitResult>,
  delayMs = 600,
) {
  return async (values: ProjectFormValues): Promise<SubmitResult> => {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    return handler(values);
  };
}
