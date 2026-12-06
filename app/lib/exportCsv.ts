import Papa from "papaparse";
import { PlotPoint, SeriesConfig } from "./loadPlotData";

export function exportPlotDataToCsv(
  plotData: PlotPoint[],
  series: SeriesConfig[],
  filename = "selected-data.csv"
): void {
  if (plotData.length === 0 || series.length === 0) return;

  const activeKeys = series.map((s) => s.key);

  const rows = plotData.map((point) => {
    const row: Record<string, string | number> = {
      Date: point.date,
    };

    for (const key of activeKeys) {
      const val = point[key];
      row[key] = typeof val === "number" && Number.isFinite(val) ? val : "";
    }

    return row;
  });

  const csv = Papa.unparse(rows, {
    columns: ["Date", ...activeKeys],
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}