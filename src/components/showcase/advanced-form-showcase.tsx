"use client";

import {
  Alert,
  Badge,
  Box,
  Button,
  Flex,
  Input,
  NativeSelect,
  Stack,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { LuCircleCheck, LuSend } from "react-icons/lu";
import { DemoCard } from "@/components/showcase/demo-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import {
  PROJECT_PLANS,
  createProjectSubmitter,
  projectSchema,
  type ProjectFormValues,
  type SubmitResult,
} from "@/lib/form-schema";

const PLAN_LABELS: Record<(typeof PROJECT_PLANS)[number], string> = {
  starter: "Starter",
  equipo: "Equipo",
  empresa: "Empresa",
};

export type ProjectSubmitHandler = (values: ProjectFormValues) => Promise<SubmitResult>;

interface AdvancedFormShowcaseProps {
  onSubmit?: ProjectSubmitHandler;
}

const defaultSubmit: ProjectSubmitHandler = createProjectSubmitter(async (values) => {
  if (values.email.toLowerCase().endsWith("@rechazar.test")) {
    return {
      ok: false,
      message: "El servidor rechazó la solicitud.",
      fieldErrors: { email: "Este email está en la lista de bloqueo" },
    };
  }
  return {
    ok: true,
    message: `Solicitud recibida para ${values.fullName} (${PLAN_LABELS[values.plan]}).`,
  };
}, 400);

const defaultValues: ProjectFormValues = {
  fullName: "",
  email: "",
  plan: "equipo",
  budget: 1500,
  brief: "",
  accepted: false,
};

export function AdvancedFormShowcase({ onSubmit = defaultSubmit }: AdvancedFormShowcaseProps) {
  const [result, setResult] = useState<SubmitResult | null>(null);
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues,
    mode: "onTouched",
  });

  const submit = handleSubmit(async (values) => {
    setResult(null);
    try {
      const response = await onSubmit(values);
      if (!response.ok) {
        for (const [field, message] of Object.entries(response.fieldErrors ?? {})) {
          if (message) setError(field as keyof ProjectFormValues, { message });
        }
        setResult(response);
        return;
      }
      setResult(response);
      reset(defaultValues);
    } catch {
      setResult({ ok: false, message: "No se pudo enviar el formulario. Inténtalo de nuevo." });
    }
  });

  function handleReset() {
    reset(defaultValues);
    setResult(null);
  }

  return (
    <DemoCard
      title="Formulario avanzado"
      description="react-hook-form + zod v4 con Field de Chakra UI v3: validación por campo, envío asíncrono, errores de servidor y estado de éxito."
    >
      <form onSubmit={submit} noValidate aria-label="Formulario de proyecto">
        <Stack gap="4">
          <Field
            label="Nombre completo"
            errorText={errors.fullName?.message}
            invalid={Boolean(errors.fullName)}
            required
          >
            <Input {...register("fullName")} placeholder="Ada Lovelace" autoComplete="name" />
          </Field>

          <Field
            label="Email"
            errorText={errors.email?.message}
            invalid={Boolean(errors.email)}
            required
          >
            <Input
              {...register("email")}
              type="email"
              placeholder="ada@ejemplo.com"
              autoComplete="email"
            />
          </Field>

          <Flex gap="4" wrap="wrap">
            <Field
              label="Plan"
              errorText={errors.plan?.message}
              invalid={Boolean(errors.plan)}
              flex="1 1 10rem"
              required
            >
              <NativeSelect.Root>
                <NativeSelect.Field {...register("plan")}>
                  {PROJECT_PLANS.map((plan) => (
                    <option key={plan} value={plan}>
                      {PLAN_LABELS[plan]}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Field>

            <Field
              label="Presupuesto (€)"
              errorText={errors.budget?.message}
              invalid={Boolean(errors.budget)}
              flex="1 1 10rem"
              required
            >
              <Input
                {...register("budget", { valueAsNumber: true })}
                type="number"
                inputMode="numeric"
                min={500}
                max={100000}
                step={100}
              />
            </Field>
          </Flex>

          <Field
            label="Resumen del proyecto"
            helperText="Entre 20 y 600 caracteres."
            errorText={errors.brief?.message}
            invalid={Boolean(errors.brief)}
            required
          >
            <Textarea
              {...register("brief")}
              rows={4}
              placeholder="Qué quieres construir y para quién."
            />
          </Field>

          <Field errorText={errors.accepted?.message} invalid={Boolean(errors.accepted)}>
            <Controller
              control={control}
              name="accepted"
              render={({ field }) => (
                <Checkbox
                  name={field.name}
                  checked={Boolean(field.value)}
                  onCheckedChange={(details) => field.onChange(Boolean(details.checked))}
                  onBlur={field.onBlur}
                >
                  Acepto los términos del servicio
                </Checkbox>
              )}
            />
          </Field>

          <Flex gap="3" wrap="wrap" align="center">
            <Button
              type="submit"
              colorPalette="brand"
              loading={isSubmitting}
              loadingText="Enviando"
            >
              <LuSend />
              Enviar solicitud
            </Button>
            <Button type="button" variant="outline" onClick={handleReset} disabled={isSubmitting}>
              Reiniciar
            </Button>
            {isSubmitSuccessful && result?.ok ? (
              <Badge colorPalette="green" variant="subtle">
                <LuCircleCheck aria-hidden="true" />
                Enviado
              </Badge>
            ) : null}
          </Flex>

          {result ? (
            <Alert.Root
              status={result.ok ? "success" : "error"}
              role={result.ok ? "status" : "alert"}
              data-testid="form-result"
            >
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>{result.ok ? "Formulario enviado" : "Error de envío"}</Alert.Title>
                <Alert.Description>{result.message}</Alert.Description>
              </Alert.Content>
            </Alert.Root>
          ) : null}

          {Object.keys(errors).length > 0 && !result ? (
            <Box>
              <Text fontSize="sm" color="fg.error" role="alert">
                Revisa los campos marcados antes de enviar.
              </Text>
            </Box>
          ) : null}
        </Stack>
      </form>
    </DemoCard>
  );
}
