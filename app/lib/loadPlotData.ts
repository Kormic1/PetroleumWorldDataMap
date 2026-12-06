import Papa from "papaparse";
import { Country } from "../types/types";

export type AxisId = "price" | "cpi";

export interface SeriesConfig {
  key: string;
  yAxisId: AxisId;
}

export interface PlotPoint {
  date: string;
  [seriesKey: string]: string | number | null | undefined;
}

interface CountryDatasetSpec {
  kind: "country";
  file: string;
  label: string;
  yAxisId: AxisId;
  scale?: number;
}

interface OilDatasetSpec {
  kind: "oil";
  file: string;
  column: "BRENT" | "WTI";
  label: string;
  yAxisId: AxisId;
  scale: number;
}

type DatasetSpec = CountryDatasetSpec | OilDatasetSpec;

const LITERS_PER_BARREL = 158.9873;

const DATASET_SPECS: Record<string, DatasetSpec> = {
  petrol: {
    kind: "country",
    file: "/data/petrol_prices.csv",
    label: "Petrol (USD/L)",
    yAxisId: "price",
  },
  diesel: {
    kind: "country",
    file: "/data/diesel_prices.csv",
    label: "Diesel (USD/L)",
    yAxisId: "price",
  },
  cpi: {
    kind: "country",
    file: "/data/cpi.csv",
    label: "CPI / HICP",
    yAxisId: "cpi",
  },
  brent: {
    kind: "oil",
    file: "/data/oil_brent_wti.csv",
    column: "BRENT",
    label: "Brent Oil (USD/L)",
    yAxisId: "price",
    scale: 1 / LITERS_PER_BARREL,
  },
  wti: {
    kind: "oil",
    file: "/data/oil_brent_wti.csv",
    column: "WTI",
    label: "WTI Oil (USD/L)",
    yAxisId: "price",
    scale: 1 / LITERS_PER_BARREL,
  },
};

const ALPHA3_TO_ALPHA2: Record<string, string> = {
  DEU: "DE",
  FRA: "FR",
  GBR: "GB",
  ITA: "IT",
  POL: "PL",
  ESP: "ES",
  USA: "US",
  CAN: "CA",
  JPN: "JP",
  AUS: "AU",
};

const ALPHA2_TO_ALPHA3: Record<string, string> = Object.fromEntries(
  Object.entries(ALPHA3_TO_ALPHA2).map(([a3, a2]) => [a2, a3])
);

function getCandidateCodes(code: string): string[] {
  const normalized = code.trim().toUpperCase();
  const candidates = new Set<string>([normalized]);

  if (ALPHA3_TO_ALPHA2[normalized]) {
    candidates.add(ALPHA3_TO_ALPHA2[normalized]);
  }
  if (ALPHA2_TO_ALPHA3[normalized]) {
    candidates.add(ALPHA2_TO_ALPHA3[normalized]);
  }

  return Array.from(candidates);
}

function parseNumericCell(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const str = String(value).trim();
  if (str === "") return null;
  const num = Number(str);
  return Number.isFinite(num) ? num : null;
}

function findMatchingHeader(
  headers: string[],
  countryCode: string
): string | undefined {
  const candidates = getCandidateCodes(countryCode);
  return headers.find((header) => candidates.includes(header.trim().toUpperCase()));
}

function parseCsvFile(
  url: string
): Promise<{ rows: Record<string, string>[]; headers: string[] }> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(url, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error(results.errors[0].message));
          return;
        }
        const headers = results.meta.fields ?? [];
        resolve({ rows: results.data, headers });
      },
      error: (err) => reject(err),
    });
  });
}

export async function buildPlotData(
  countries: Country[],
  analysisOptions: string[]
): Promise<{ data: PlotPoint[]; series: SeriesConfig[] }> {
  const activeOptions = Array.from(
    new Set(analysisOptions.filter((opt) => Boolean(DATASET_SPECS[opt])))
  );
  if (activeOptions.length === 0) {
    return { data: [], series: [] };
  }

  const uniqueFiles = Array.from(
    new Set(activeOptions.map((opt) => DATASET_SPECS[opt].file))
  );
  const parsedFiles = new Map<
    string,
    { rows: Record<string, string>[]; headers: string[] }
  >();

  await Promise.all(
    uniqueFiles.map(async (file) => {
      const parsed = await parseCsvFile(file);
      parsedFiles.set(file, parsed);
    })
  );

  const byDate = new Map<string, PlotPoint>();
  const series: SeriesConfig[] = [];

  for (const opt of activeOptions) {
    const spec = DATASET_SPECS[opt];
    const fileData = parsedFiles.get(spec.file);
    if (!fileData) continue;

    const { rows, headers } = fileData;

    if (spec.kind === "oil") {
      const key: string = spec.label;
      series.push({ key, yAxisId: spec.yAxisId });

      for (const row of rows) {
        const date: string = String(row["Date"] ?? "").trim();
        const raw = parseNumericCell(row[spec.column]);
        if (raw === null) continue;

        const point: PlotPoint = byDate.get(date) ?? { date };
        point[key] = Number((raw * spec.scale).toFixed(4));
        byDate.set(date, point);
      }
    } else {
      if (countries.length === 0) continue;

      const matchedColumns = countries
        .map((country) => ({
          country,
          columnName: findMatchingHeader(headers, country.code),
        }))
        .filter(
          (entry): entry is { country: Country; columnName: string } =>
            Boolean(entry.columnName)
        );

      for (const { country } of matchedColumns) {
        series.push({
          key: `${country.name} - ${spec.label}`,
          yAxisId: spec.yAxisId,
        });
      }

      for (const row of rows) {
        const date: string = String(row["Date"] ?? "").trim();
        if (!date) continue;

        for (const { country, columnName } of matchedColumns) {
          const raw = parseNumericCell(row[columnName]);
          if (raw === null) continue;
          
          const key: string = `${country.name} - ${spec.label}`;
          const point: PlotPoint = byDate.get(date) ?? { date };
          point[key] = Number((raw * (spec.scale ?? 1)).toFixed(4));
          byDate.set(date, point);
        }
      }
    }
  }

  const data = Array.from(byDate.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  return { data, series };
}