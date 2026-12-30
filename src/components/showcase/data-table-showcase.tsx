"use client";

import {
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  Input,
  NativeSelect,
  Stack,
  Stat,
  Table,
  Text,
} from "@chakra-ui/react";
import {
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  columnFilteringFeature,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { LuArrowDown, LuArrowUp, LuArrowUpDown, LuSearch, LuX } from "react-icons/lu";
import { DemoCard } from "@/components/showcase/demo-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import {
  PAGE_SIZE_OPTIONS,
  STATUS_COLOR,
  TEAM_MEMBERS,
  formatJoinedDate,
  summarizeMembers,
  type MemberStatus,
  type TeamMember,
} from "@/lib/table-data";

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
});

const columnHelper = createColumnHelper<typeof features, TeamMember>();

const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    enableSorting: false,
    enableGlobalFilter: false,
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
        }
        onCheckedChange={(details) => table.toggleAllPageRowsSelected(Boolean(details.checked))}
        inputProps={{ "aria-label": "Seleccionar todas las filas de la página" }}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(details) => row.toggleSelected(Boolean(details.checked))}
        inputProps={{ "aria-label": `Seleccionar ${row.original.name}` }}
      />
    ),
  }),
  columnHelper.accessor("name", {
    header: "Nombre",
    cell: (info) => (
      <Text fontWeight="medium" color="fg">
        {info.getValue()}
      </Text>
    ),
  }),
  columnHelper.accessor("role", {
    header: "Rol",
    sortFn: "text",
  }),
  columnHelper.accessor("status", {
    header: "Estado",
    sortFn: "text",
    cell: (info) => (
      <Badge variant="subtle" colorPalette={STATUS_COLOR[info.getValue()]}>
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("score", {
    header: "Puntuación",
    sortFn: "alphanumeric",
    cell: (info) => (
      <Text fontFamily="mono" textAlign="end" display="block">
        {info.getValue()}
      </Text>
    ),
  }),
  columnHelper.accessor("joined", {
    header: "Alta",
    sortFn: "text",
    cell: (info) => formatJoinedDate(info.getValue()),
  }),
]);

const initialPagination = { pageIndex: 0, pageSize: 8 };

function SortIcon({ direction }: { direction: false | "asc" | "desc" }) {
  if (direction === "asc") return <LuArrowUp aria-hidden="true" />;
  if (direction === "desc") return <LuArrowDown aria-hidden="true" />;
  return <LuArrowUpDown aria-hidden="true" opacity={0.6} />;
}

export function DataTableShowcase() {
  const [data] = useState<TeamMember[]>(TEAM_MEMBERS);
  const [search, setSearch] = useState("");
  const summary = useMemo(() => summarizeMembers(data), [data]);

  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => row.id,
    initialState: { pagination: initialPagination },
  });

  const rows = table.getRowModel().rows;
  const selectedCount = table.getSelectedRowIds().length;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageCount = table.getPageCount();
  const pageIndex = table.state.pagination.pageIndex;
  const firstRow = filteredCount === 0 ? 0 : pageIndex * table.state.pagination.pageSize + 1;
  const lastRow = Math.min((pageIndex + 1) * table.state.pagination.pageSize, filteredCount);

  function handleSearch(value: string) {
    setSearch(value);
    table.setGlobalFilter(value);
  }

  function clearFilters() {
    setSearch("");
    table.setGlobalFilter(undefined);
    table.resetSorting();
    table.resetPagination();
  }

  return (
    <Stack gap="6">
      <Flex gap="4" wrap="wrap">
        <Stat.Root flex="1 1 10rem" borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Miembros</Stat.Label>
          <Stat.ValueText>{summary.total}</Stat.ValueText>
        </Stat.Root>
        <Stat.Root flex="1 1 10rem" borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Activos</Stat.Label>
          <Stat.ValueText>{summary.byStatus.Activo}</Stat.ValueText>
        </Stat.Root>
        <Stat.Root flex="1 1 10rem" borderWidth="1px" borderColor="border" rounded="xl" p="4">
          <Stat.Label>Puntuación media</Stat.Label>
          <Stat.ValueText>{summary.averageScore}</Stat.ValueText>
        </Stat.Root>
      </Flex>

      <DemoCard
        title="Tabla de datos"
        description="TanStack Table v9 (headless) con orden por columna, filtro global, paginación y selección de filas; el marcado y los estilos son de Chakra UI."
      >
        <Stack gap="4">
          <Flex gap="3" wrap="wrap" align="end" justify="space-between">
            <Box flex="1 1 16rem" maxW="md">
              <Field
                label="Buscar"
                ids={{
                  root: "team-search-root",
                  control: "team-search",
                  label: "team-search-label",
                  errorText: "team-search-error",
                  helperText: "team-search-helper",
                }}
              >
                <Box position="relative">
                  <Box
                    position="absolute"
                    insetStart="3"
                    top="50%"
                    transform="translateY(-50%)"
                    color="fg.muted"
                    pointerEvents="none"
                  >
                    <LuSearch aria-hidden="true" />
                  </Box>
                  <Input
                    id="team-search"
                    type="search"
                    ps="9"
                    placeholder="Nombre, rol, estado…"
                    value={search}
                    onChange={(event) => handleSearch(event.target.value)}
                  />
                </Box>
              </Field>
            </Box>

            <HStack gap="3" wrap="wrap">
              <Field
                label="Filas por página"
                width="8rem"
                ids={{
                  root: "team-page-size-root",
                  control: "team-page-size",
                  label: "team-page-size-label",
                  errorText: "team-page-size-error",
                  helperText: "team-page-size-helper",
                }}
              >
                <NativeSelect.Root size="sm">
                  <NativeSelect.Field
                    id="team-page-size"
                    value={String(table.state.pagination.pageSize)}
                    onChange={(event) => table.setPageSize(Number(event.target.value))}
                  >
                    {PAGE_SIZE_OPTIONS.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </NativeSelect.Field>
                  <NativeSelect.Indicator />
                </NativeSelect.Root>
              </Field>
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                disabled={search === "" && table.state.sorting.length === 0}
              >
                <LuX aria-hidden="true" />
                Limpiar
              </Button>
            </HStack>
          </Flex>

          <Table.ScrollArea borderWidth="1px" rounded="md" borderColor="border">
            <Table.Root size="sm" variant="line" interactive>
              <Table.Header>
                {table.getHeaderGroups().map((headerGroup) => (
                  <Table.Row key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const sorted = header.column.getIsSorted();
                      const ariaSort =
                        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : "none";
                      return (
                        <Table.ColumnHeader
                          key={header.id}
                          scope="col"
                          aria-sort={header.column.getCanSort() ? ariaSort : undefined}
                          width={header.column.id === "select" ? "10" : undefined}
                          textAlign={header.column.id === "score" ? "end" : undefined}
                        >
                          {header.column.getCanSort() ? (
                            <Button
                              variant="ghost"
                              size="xs"
                              onClick={header.column.getToggleSortingHandler()}
                              aria-label={`Ordenar por ${header.column.id === "name" ? "nombre" : header.column.id === "role" ? "rol" : header.column.id === "status" ? "estado" : header.column.id === "score" ? "puntuación" : "alta"}`}
                            >
                              <table.FlexRender header={header} />
                              <SortIcon direction={sorted} />
                            </Button>
                          ) : (
                            <table.FlexRender header={header} />
                          )}
                        </Table.ColumnHeader>
                      );
                    })}
                  </Table.Row>
                ))}
              </Table.Header>
              <Table.Body>
                {rows.length === 0 ? (
                  <Table.Row>
                    <Table.Cell colSpan={columns.length} textAlign="center" py="10">
                      <Stack gap="2" align="center">
                        <Text fontWeight="medium">Sin resultados</Text>
                        <Text color="fg.muted" fontSize="sm">
                          No hay miembros que coincidan con la búsqueda actual.
                        </Text>
                        <Button size="sm" variant="outline" onClick={clearFilters}>
                          Limpiar filtros
                        </Button>
                      </Stack>
                    </Table.Cell>
                  </Table.Row>
                ) : (
                  rows.map((row) => (
                    <Table.Row
                      key={row.id}
                      data-state={row.getIsSelected() ? "selected" : undefined}
                      bg={row.getIsSelected() ? "brand.subtle" : undefined}
                    >
                      {row.getAllCells().map((cell) => (
                        <Table.Cell
                          key={cell.id}
                          textAlign={cell.column.id === "score" ? "end" : undefined}
                        >
                          <table.FlexRender cell={cell} />
                        </Table.Cell>
                      ))}
                    </Table.Row>
                  ))
                )}
              </Table.Body>
            </Table.Root>
          </Table.ScrollArea>

          <Flex gap="3" wrap="wrap" align="center" justify="space-between">
            <Text fontSize="sm" color="fg.muted" aria-live="polite">
              {filteredCount === 0
                ? "0 resultados"
                : `Mostrando ${firstRow}–${lastRow} de ${filteredCount} · ${selectedCount} seleccionadas`}
            </Text>
            <HStack gap="2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Anterior
              </Button>
              <Text fontSize="sm" color="fg.muted">
                Página {pageIndex + 1} de {Math.max(pageCount, 1)}
              </Text>
              <Button
                size="sm"
                variant="outline"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Siguiente
              </Button>
            </HStack>
          </Flex>
        </Stack>
      </DemoCard>
    </Stack>
  );
}
