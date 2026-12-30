import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DataTableShowcase } from "@/components/showcase/data-table-showcase";
import { TestProviders } from "./test-utils";

function renderTable() {
  return render(
    <TestProviders>
      <DataTableShowcase />
    </TestProviders>,
  );
}

describe("DataTableShowcase", () => {
  it("paginates and changes the page size", async () => {
    const user = userEvent.setup();
    renderTable();

    expect(screen.getByText(/Mostrando 1–8 de 24/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Siguiente" }));
    expect(screen.getByText(/Mostrando 9–16 de 24/)).toBeInTheDocument();
    expect(screen.getByText("Página 2 de 3")).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Filas por página"), "12");
    expect(screen.getByText(/Mostrando 1–12 de 24/)).toBeInTheDocument();
    expect(screen.getByText("Página 1 de 2")).toBeInTheDocument();
  });

  it("sorts rows by score and exposes aria-sort", async () => {
    const user = userEvent.setup();
    renderTable();

    const sortButton = () => screen.getByRole("button", { name: "Ordenar por puntuación" });
    const header = () => sortButton().closest("th");
    expect(header()).toHaveAttribute("aria-sort", "none");

    await user.click(sortButton());
    expect(header()).toHaveAttribute("aria-sort", "descending");
    const firstDesc = within(screen.getAllByRole("row")[1]).getAllByRole("cell").at(-2);
    expect(firstDesc).toHaveTextContent("95");

    await user.click(sortButton());
    expect(header()).toHaveAttribute("aria-sort", "ascending");
    const firstAsc = within(screen.getAllByRole("row")[1]).getAllByRole("cell").at(-2);
    expect(firstAsc).toHaveTextContent("61");
  });

  it("filters with the search input and shows the empty state", async () => {
    const user = userEvent.setup();
    renderTable();

    const search = screen.getByLabelText("Buscar");
    await user.type(search, "Ana");
    expect(screen.getByText(/Mostrando 1–1 de 1/)).toBeInTheDocument();
    expect(screen.getByText("Ana López")).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, "inexistente");
    expect(screen.getByText("Sin resultados")).toBeInTheDocument();
    expect(screen.getByText("0 resultados")).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: "Limpiar filtros" })[0]);
    expect(screen.getByText(/Mostrando 1–8 de 24/)).toBeInTheDocument();
  });

  it("selects rows and selects all rows on the current page", async () => {
    const user = userEvent.setup();
    renderTable();

    await user.click(screen.getByRole("checkbox", { name: "Seleccionar Ana López" }));
    expect(screen.getByText(/1 seleccionadas/)).toBeInTheDocument();

    await user.click(
      screen.getByRole("checkbox", { name: "Seleccionar todas las filas de la página" }),
    );
    expect(screen.getByText(/8 seleccionadas/)).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: "Seleccionar todas las filas de la página" }),
    ).toBeChecked();
  });
});
