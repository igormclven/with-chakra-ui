export type MemberStatus = "Activo" | "Invitado" | "Inactivo";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: MemberStatus;
  score: number;
  joined: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "m01",
    name: "Ana López",
    role: "Diseño",
    status: "Activo",
    score: 92,
    joined: "2024-02-12",
  },
  {
    id: "m02",
    name: "Bruno Díaz",
    role: "Frontend",
    status: "Activo",
    score: 87,
    joined: "2024-03-04",
  },
  {
    id: "m03",
    name: "Carla Ruiz",
    role: "Producto",
    status: "Invitado",
    score: 74,
    joined: "2024-05-21",
  },
  {
    id: "m04",
    name: "Diego Mora",
    role: "Backend",
    status: "Activo",
    score: 81,
    joined: "2024-01-09",
  },
  {
    id: "m05",
    name: "Elena Vega",
    role: "QA",
    status: "Inactivo",
    score: 66,
    joined: "2023-11-30",
  },
  {
    id: "m06",
    name: "Fabián Ortiz",
    role: "Data",
    status: "Activo",
    score: 95,
    joined: "2024-06-17",
  },
  {
    id: "m07",
    name: "Gabriela Soto",
    role: "Frontend",
    status: "Activo",
    score: 78,
    joined: "2024-08-02",
  },
  {
    id: "m08",
    name: "Héctor Pardo",
    role: "Backend",
    status: "Invitado",
    score: 70,
    joined: "2024-09-13",
  },
  {
    id: "m09",
    name: "Irene Campos",
    role: "Diseño",
    status: "Activo",
    score: 88,
    joined: "2024-04-25",
  },
  {
    id: "m10",
    name: "Javier Nieto",
    role: "QA",
    status: "Activo",
    score: 73,
    joined: "2024-07-08",
  },
  {
    id: "m11",
    name: "Karen Rivas",
    role: "Producto",
    status: "Inactivo",
    score: 61,
    joined: "2023-12-19",
  },
  {
    id: "m12",
    name: "Luis Herrera",
    role: "Data",
    status: "Activo",
    score: 90,
    joined: "2024-10-01",
  },
  {
    id: "m13",
    name: "Marta Solís",
    role: "Frontend",
    status: "Invitado",
    score: 76,
    joined: "2025-01-15",
  },
  {
    id: "m14",
    name: "Nicolás Ferrer",
    role: "Backend",
    status: "Activo",
    score: 84,
    joined: "2024-11-22",
  },
  {
    id: "m15",
    name: "Olga Prieto",
    role: "Diseño",
    status: "Activo",
    score: 89,
    joined: "2025-02-06",
  },
  {
    id: "m16",
    name: "Pablo Lozano",
    role: "QA",
    status: "Invitado",
    score: 69,
    joined: "2025-03-10",
  },
  {
    id: "m17",
    name: "Queralt Sanz",
    role: "Producto",
    status: "Activo",
    score: 82,
    joined: "2025-04-18",
  },
  {
    id: "m18",
    name: "Raúl Benítez",
    role: "Data",
    status: "Inactivo",
    score: 64,
    joined: "2024-02-28",
  },
  {
    id: "m19",
    name: "Sara Molina",
    role: "Frontend",
    status: "Activo",
    score: 91,
    joined: "2025-05-09",
  },
  {
    id: "m20",
    name: "Tomás Aranda",
    role: "Backend",
    status: "Activo",
    score: 79,
    joined: "2025-06-20",
  },
  {
    id: "m21",
    name: "Ursula Ponce",
    role: "Diseño",
    status: "Invitado",
    score: 72,
    joined: "2025-07-11",
  },
  {
    id: "m22",
    name: "Víctor Castro",
    role: "QA",
    status: "Activo",
    score: 85,
    joined: "2025-08-01",
  },
  {
    id: "m23",
    name: "Wendy Salas",
    role: "Producto",
    status: "Activo",
    score: 80,
    joined: "2025-09-12",
  },
  {
    id: "m24",
    name: "Ximena Duarte",
    role: "Data",
    status: "Activo",
    score: 93,
    joined: "2025-10-24",
  },
];

export const PAGE_SIZE_OPTIONS = [8, 12, 24] as const;

export const STATUS_COLOR: Record<MemberStatus, string> = {
  Activo: "green",
  Invitado: "orange",
  Inactivo: "gray",
};

export interface MemberSummary {
  total: number;
  byStatus: Record<MemberStatus, number>;
  averageScore: number;
}

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatJoinedDate(iso: string): string {
  return dateFormatter.format(new Date(`${iso}T00:00:00Z`));
}

export function summarizeMembers(rows: readonly TeamMember[]): MemberSummary {
  const byStatus: Record<MemberStatus, number> = { Activo: 0, Invitado: 0, Inactivo: 0 };
  let scoreTotal = 0;

  for (const row of rows) {
    byStatus[row.status] += 1;
    scoreTotal += row.score;
  }

  return {
    total: rows.length,
    byStatus,
    averageScore: rows.length === 0 ? 0 : Math.round((scoreTotal / rows.length) * 10) / 10,
  };
}
