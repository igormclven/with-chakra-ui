import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PanelCharts } from "@/components/charts/panel-charts";
import { TestProviders } from "./test-utils";

describe("PanelCharts", () => {
  it("renders the summary stats and the accessible tables", () => {
    render(
      <TestProviders>
        <PanelCharts />
      </TestProviders>,
    );

    expect(screen.getByText("90.200")).toBeInTheDocument();
    expect(screen.getByText("7160")).toBeInTheDocument();
    expect(screen.getByText("7,9 %")).toBeInTheDocument();
    expect(screen.getByText("Dic · 980")).toBeInTheDocument();

    const visitsTable = screen.getByRole("table", { name: "Datos del gráfico: visitas por mes" });
    expect(within(visitsTable).getAllByRole("row")).toHaveLength(13);
    expect(within(visitsTable).getByText("11.400")).toBeInTheDocument();

    const conversionsTable = screen.getByRole("table", {
      name: "Datos del gráfico: conversiones por mes",
    });
    expect(within(conversionsTable).getAllByRole("row")).toHaveLength(13);
  });

  it("renders the plan breakdown with percentages", () => {
    render(
      <TestProviders>
        <PanelCharts />
      </TestProviders>,
    );

    expect(screen.getByText("Starter")).toBeInTheDocument();
    expect(screen.getByText("1240 (51,2 %)")).toBeInTheDocument();
    expect(screen.getByText("860 (35,5 %)")).toBeInTheDocument();
    expect(screen.getByText("320 (13,2 %)")).toBeInTheDocument();
  });

  it("labels every chart frame", () => {
    render(
      <TestProviders>
        <PanelCharts />
      </TestProviders>,
    );

    expect(
      screen.getByLabelText(/Visitas mensuales: Área con la evolución de visitas/),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/Conversiones por mes: Barras con el número de conversiones/),
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/Usuarios por plan: Distribución de usuarios según el plan/),
    ).toBeInTheDocument();
  });
});
