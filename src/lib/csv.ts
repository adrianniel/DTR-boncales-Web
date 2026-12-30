type Cell = string | number | null;

/**
 * One line of a file that Excel opens. A name that starts like a formula gets a quote in front,
 * so Excel shows it and never runs it.
 */
const line = (cells: Cell[]) =>
  cells
    .map((cell) => {
      if (typeof cell === 'number') return String(cell);
      const text = cell ?? '';
      const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
      return /[",\n\r]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
    })
    .join(',');

export const toCsv = (rows: Cell[][]) => rows.map(line).join('\r\n');

/** The mark in front tells Excel that the file is UTF-8, so ñ stays ñ. */
export function downloadCsv(name: string, rows: Cell[][]) {
  const url = URL.createObjectURL(
    new Blob([`\uFEFF${toCsv(rows)}`], { type: 'text/csv;charset=utf-8' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
