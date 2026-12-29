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

test("navigates across the three routes from the header", async ({ page }) => {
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

  for (const path of ["/", "/componentes", "/playground"]) {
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
