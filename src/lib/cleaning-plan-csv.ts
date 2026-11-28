export type WeeklyPlanCsvInput = {
  versionLabel: string;
  weekOf?: string;
  days: readonly string[];
  tasks: readonly string[];
  dailyTasks: readonly string[];
  monthlyTasks: readonly string[];
};

// Excel in Spanish locales expects ";" as the column separator; the BOM keeps
// UTF-8 accents intact when the file is double-clicked instead of imported.
const separator = ";";

function cell(value: string) {
  return `"${value.replace(/"/g, '""').replace(/\r?\n/g, " ")}"`;
}

function row(values: string[]) {
  return values.map(cell).join(separator);
}

/**
 * The same four columns the printed template uses, so a reader can move
 * between paper, PDF and spreadsheet without rethinking the layout.
 */
export function buildWeeklyPlanCsv({
  versionLabel,
  weekOf = "",
  days,
  tasks,
  dailyTasks,
  monthlyTasks,
}: WeeklyPlanCsvInput) {
  const rows: string[] = [
    row(["Plan de limpieza semanal", `Versión: ${versionLabel}`]),
    row(["Semana del", weekOf]),
    "",
    row(["Día", "Zona y tarea", "Responsable", "Hecho"]),
  ];

  days.forEach((day, index) => {
    rows.push(row([day, tasks[index] ?? "", "", ""]));
  });

  rows.push("", row(["Repaso diario (5–10 min)", "Tarea", "Responsable", "Hecho"]));
  dailyTasks.forEach((task) => rows.push(row(["", task, "", ""])));

  rows.push("", row(["Tarea del mes", "Tarea", "Responsable", "Hecho"]));
  monthlyTasks.forEach((task) => rows.push(row(["", task, "", ""])));

  rows.push("", row(["Notas", ""]));

  return `\uFEFF${rows.join("\r\n")}\r\n`;
}
