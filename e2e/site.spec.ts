import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("loads the home page with streaming content and without browser errors", async ({ page }) => {
  const errors = trackErrors(page);

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /with chakra-ui/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver componentes" })).toBeVisible();
  await expect(page.getByTestId("streamed-panel")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Contenido en streaming" })).toBeVisible();
  await expect(page.getByText(/Hora de render en servidor/)).toBeVisible();
  expect(errors).toEqual([]);
});

test("navigates across the original routes from the header", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Componentes", exact: true }).click();
  await expect(page).toHaveURL(/\/componentes$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Componentes de Chakra UI v3" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Playground", exact: true }).click();
  await expect(page).toHaveURL(/\/playground$/);
  await expect(page.getByRole("heading", { level: 1, name: "Laboratorio de tema" })).toBeVisible();

  await nav.getByRole("link", { name: "Inicio", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: /with chakra-ui/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test("navigates across the new extension routes from the header", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await nav.getByRole("link", { name: "Tabla", exact: true }).click();
  await expect(page).toHaveURL(/\/tabla$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Tabla de datos con TanStack Table" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Formulario", exact: true }).click();
  await expect(page).toHaveURL(/\/formulario$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Formulario con react-hook-form y zod" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Panel", exact: true }).click();
  await expect(page).toHaveURL(/\/panel$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Panel de métricas con Recharts" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Animaciones", exact: true }).click();
  await expect(page).toHaveURL(/\/animaciones$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Animaciones con Motion" }),
  ).toBeVisible();

  expect(errors).toEqual([]);
});

test("sorts, filters, paginates and selects rows in the data table", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/tabla");

  await expect(page.getByText(/Mostrando 1–8 de 24/)).toBeVisible();
  await page.getByRole("button", { name: "Siguiente" }).click();
  await expect(page.getByText(/Mostrando 9–16 de 24/)).toBeVisible();

  const scoreButton = page.getByRole("button", { name: "Ordenar por puntuación" });
  await scoreButton.click();
  await expect(page.getByRole("columnheader", { name: /Ordenar por puntuación/ })).toHaveAttribute(
    "aria-sort",
    "descending",
  );

  await page.getByLabel("Buscar").fill("Ana");
  await expect(page.getByText(/Mostrando 1–1 de 1/)).toBeVisible();
  await expect(page.getByText("Ana López")).toBeVisible();

  await page.getByLabel("Buscar").fill("inexistente");
  await expect(page.getByText("Sin resultados")).toBeVisible();
  await page.getByRole("button", { name: "Limpiar filtros" }).click();
  await expect(page.getByText(/Mostrando 1–8 de 24/)).toBeVisible();

  await page
    .getByRole("checkbox", { name: "Seleccionar Ana López" })
    .locator("xpath=ancestor::label[1]")
    .click();
  await expect(page.getByText(/1 seleccionadas/)).toBeVisible();
  expect(errors).toEqual([]);
});

test("validates, submits and maps server errors in the advanced form", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/formulario");

  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.getByText("El nombre debe tener al menos 2 caracteres")).toBeVisible();
  await expect(page.getByText("El email es obligatorio")).toBeVisible();

  await page.getByLabel(/Nombre completo/).fill("Ada Lovelace");
  await page.getByLabel(/Email/).fill("ada@rechazar.test");
  await page.getByLabel(/Plan/).selectOption("starter");
  await page.getByLabel(/Presupuesto/).fill("2000");
  await page
    .getByLabel(/Resumen del proyecto/)
    .fill("Necesitamos un panel de métricas accesible y rápido.");
  await page.getByText("Acepto los términos del servicio", { exact: true }).click();
  await page.getByRole("button", { name: /Enviar solicitud/ }).click();

  await expect(page.getByText("Error de envío")).toBeVisible();
  await expect(page.getByText("Este email está en la lista de bloqueo")).toBeVisible();
  await expect(page.getByLabel(/Nombre completo/)).toHaveValue("Ada Lovelace");

  await page.getByLabel(/Email/).fill("ada@ejemplo.com");
  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.getByText("Formulario enviado")).toBeVisible();
  await expect(page.getByLabel(/Nombre completo/)).toHaveValue("");
  expect(errors).toEqual([]);
});

test("renders the charts panel and updates colors with color mode", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/panel");

  await expect(page.getByText("90.200")).toBeVisible();
  await expect(
    page.getByRole("table", { name: "Datos del gráfico: visitas por mes" }),
  ).toBeVisible();
  await expect(page.getByText("1240 (51,2 %)")).toBeVisible();

  const chartFrame = page.getByTestId("chart-frame").first();
  await expect(chartFrame.locator("svg").first()).toBeVisible();

  const curve = chartFrame.locator("path.recharts-area-curve");
  const lightStroke = await curve.evaluate((node) => getComputedStyle(node).stroke);

  await page.evaluate(() => {
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
  });
  await expect
    .poll(() => curve.evaluate((node) => getComputedStyle(node).stroke))
    .not.toBe(lightStroke);

  expect(errors).toEqual([]);
});

test("keeps animation content visible when motion is disabled", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/playground");
  await page.getByRole("button", { name: "Animaciones activas" }).click();
  await expect(page.getByRole("button", { name: "Animaciones desactivadas" })).toBeVisible();

  await page.goto("/animaciones");
  await expect(page.getByText("Pulsa o pasa el ratón")).toBeVisible();
  await expect(page.getByText("Este aviso entra y sale con AnimatePresence.")).toBeVisible();
  await expect(page.getByTestId("motion-state")).toContainText(
    "Movimiento del laboratorio: desactivado.",
  );

  await page.getByRole("button", { name: /Ocultar aviso/ }).click();
  await expect(page.getByText("Este aviso entra y sale con AnimatePresence.")).not.toBeVisible();
  expect(errors).toEqual([]);
});

test("persists and resets the playground settings", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/playground");

  await expect(page.getByRole("heading", { level: 1, name: "Laboratorio de tema" })).toBeVisible();
  await page.getByRole("button", { name: "Rosa" }).click();
  await expect(page.getByRole("button", { name: "Rosa" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("paleta: pink")).toBeVisible();

  await page.getByRole("button", { name: "Grande" }).click();
  await page.getByRole("button", { name: "Compacta" }).click();
  await page.getByRole("button", { name: "Animaciones activas" }).click();
  await expect(page.getByRole("button", { name: "Animaciones desactivadas" })).toBeVisible();
  await expect(page.locator('[data-motion="off"]').first()).toBeAttached();

  const snippet = page.locator("pre code");
  await expect(snippet).toContainText('colorPalette="pink"');
  await expect(snippet).toContainText('rounded="xl"');
  await expect(snippet).toContainText('data-motion="off"');

  await page.reload();
  await expect(page.getByRole("button", { name: "Rosa" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Animaciones desactivadas" })).toBeVisible();
  await expect(page.getByText("paleta: pink")).toBeVisible();
  await expect(page.locator("pre code")).toContainText('colorPalette="pink"');

  await page.getByRole("button", { name: "Restablecer" }).click();
  await expect(page.getByRole("button", { name: "Violeta" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByText("paleta: purple")).toBeVisible();
  await expect(page.locator("pre code")).toContainText('colorPalette="purple"');
  expect(errors).toEqual([]);
});

test("switches color mode and persists it after reload", async ({ page }) => {
  await page.goto("/playground");

  const playground = page.getByTestId("playground");
  await expect(playground.getByRole("button", { name: "Oscuro", exact: true })).toBeVisible();
  await playground.getByRole("button", { name: "Oscuro", exact: true }).click();
  await expect(playground.getByRole("button", { name: "Oscuro", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
    .toBe(true);

  const darkBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await page.reload();
  await expect(playground.getByRole("button", { name: "Oscuro", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
    .toBe(true);

  await playground.getByRole("button", { name: "Claro", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.classList.contains("light")))
    .toBe(true);
  const lightBackground = await page.evaluate(
    () => getComputedStyle(document.body).backgroundColor,
  );
  expect(lightBackground).not.toBe(darkBackground);

  await playground.getByRole("button", { name: "Sistema", exact: true }).click();
  await expect(playground.getByRole("button", { name: "Sistema", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("interacts with forms, tabs, accordion, dialogs, drawer, menu, and toast", async ({
  page,
}) => {
  const errors = trackErrors(page);
  await page.goto("/componentes");

  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Escribe al menos 2 caracteres")).toBeVisible();
  await expect(page.getByText("Introduce un email válido")).toBeVisible();

  await page.locator("#showcase-name").fill("Ada Lovelace");
  await page.locator("#showcase-email").fill("ada@ejemplo.com");
  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Formulario enviado")).toBeVisible();

  await page.getByRole("tab", { name: "Código" }).click();
  await expect(page.getByText(/Cada panel se asocia a su disparador/)).toBeVisible();

  const accordion = page.getByRole("button", { name: "¿Por qué sigue estando Emotion?" });
  await accordion.click();
  await expect(accordion).toHaveAttribute("aria-expanded", "true");

  await page.getByRole("button", { name: "Abrir dialog" }).click();
  const dialog = page.getByRole("dialog", { name: "Confirmar acción" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Abrir dialog" }).click();
  await dialog.getByRole("button", { name: "Confirmar" }).click();
  await expect(page.getByText("Acción confirmada en el dialog")).toBeVisible();

  await page.getByRole("button", { name: "Abrir drawer" }).click();
  const drawer = page.getByRole("dialog", { name: "Ajustes rápidos" });
  await expect(drawer).toBeVisible();
  await drawer.getByRole("button", { name: "Guardar" }).click();
  await expect(page.getByText("Cambios guardados en el drawer")).toBeVisible();

  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("menuitem", { name: "Mi perfil" })).toBeVisible();
  await page.keyboard.press("Escape");

  await page.getByRole("button", { name: "Mostrar toast" }).click();
  await expect(page.getByText("Cambios guardados", { exact: true })).toBeVisible();

  expect(errors).toEqual([]);
});

test("copies the playground snippet", async ({ page, browserName }) => {
  await page.goto("/playground");
  await expect(page.getByRole("button", { name: /Copiar snippet/i })).toBeVisible();

  await page.getByRole("button", { name: /Copiar snippet/i }).click();

  if (browserName === "chromium") {
    await expect(page.getByText("Snippet copiado al portapapeles.")).toBeVisible();
  } else {
    await expect(
      page.getByText(/Snippet copiado al portapapeles\.|No se pudo copiar al portapapeles/),
    ).toBeVisible();
  }
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  for (const path of [
    "/",
    "/componentes",
    "/playground",
    "/tabla",
    "/formulario",
    "/panel",
    "/animaciones",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow, `horizontal overflow at ${path}`).toBe(false);
  }
});

test("renders Emotion styles in the server HTML", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);
  const html = await response.text();
  expect(html).toContain('data-emotion="css ');
  expect(html).toContain("with");
  expect(html).toContain("Contenido en streaming");
});

test("shows the not-found page for unknown routes", async ({ page }) => {
  const response = await page.goto("/ruta-que-no-existe");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Esta página no existe" }),
  ).toBeVisible();
});
