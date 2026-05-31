export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("ru-RU").format(new Date(`${value}T00:00:00`));
}

export function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatWeight(value: number): string {
  return `${new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 3,
  }).format(value)} кг`;
}
