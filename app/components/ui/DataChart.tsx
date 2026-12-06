"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Country } from "../../types/types";
import { Button } from "./Button";
import { buildPlotData, PlotPoint, SeriesConfig } from "../../lib/loadPlotData";
import { exportPlotDataToCsv } from "../../lib/exportCsv";

interface DataChartProps {
  isOpen: boolean;
  countries: Country[];
  analysisOptions: string[];
}

const COLORS = [
  "#f59e0b",
  "#38bdf8",
  "#34d399",
  "#f472b6",
  "#a78bfa",
  "#fb7185",
  "#2dd4bf",
  "#facc15",
];

export function DataChart({
  isOpen,
  countries,
  analysisOptions,
}: DataChartProps) {
  const [plotData, setPlotData] = useState<PlotPoint[]>([]);
  const [series, setSeries] = useState<SeriesConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    buildPlotData(countries, analysisOptions)
      .then(({ data, series: nextSeries }) => {
        if (cancelled) return;
        setPlotData(data);
        setSeries(nextSeries);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load CSV data.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, countries, analysisOptions]);

  const { cpiDomain, cpiTicks } = useMemo<{
    cpiDomain: [number, number] | undefined;
    cpiTicks: number[] | undefined;
  }>(() => {
    const cpiKeys = series
      .filter((s) => s.yAxisId === "cpi")
      .map((s) => s.key);

    if (cpiKeys.length === 0) {
      return { cpiDomain: undefined, cpiTicks: undefined };
    }

    let min = Infinity;
    let max = -Infinity;

    for (const point of plotData) {
      for (const key of cpiKeys) {
        const val = point[key];
        if (typeof val === "number" && Number.isFinite(val)) {
          if (val < min) min = val;
          if (val > max) max = val;
        }
      }
    }

    if (!Number.isFinite(min) || !Number.isFinite(max)) {
      return { cpiDomain: undefined, cpiTicks: undefined };
    }

    let low: number;
    let high: number;

    if (min === max) {
      const pad = Math.max(Math.abs(min) * 0.05, 1);
      low = Math.floor(min - pad);
      high = Math.ceil(max + pad);
    } else {
      const span = max - min;
      const pad = span * 0.1;
      low = Math.floor(min - pad);
      high = Math.ceil(max + pad);
    }

    const steps = 5; // 5 intervals = 6 evenly spaced ticks
    const stepSize = (high - low) / steps;
    const ticks = Array.from({ length: steps + 1 }, (_, i) =>
      Number((low + stepSize * i).toFixed(1))
    );

    return {
      cpiDomain: [low, high],
      cpiTicks: ticks,
    };
  }, [plotData, series]);

  const januaryTicks = useMemo(
    () =>
      plotData
        .map((point) => point.date)
        .filter((date) => /^\d{4}-01$/.test(date)),
    [plotData]
  );

  if (loading) {
    return <p className="text-sm text-neutral-300">Loading dataset...</p>;
  }

  if (error) {
    return <p className="text-sm text-red-400">{error}</p>;
  }

  if (plotData.length === 0) {
    return (
      <p className="text-sm text-neutral-400">
        No matching rows found for the selected countries and data types.
      </p>
    );
  }

  const hasPriceAxis = series.some((s) => s.yAxisId === "price");
  const hasCpiAxis = series.some((s) => s.yAxisId === "cpi");

  return (
    <>
      <div className="mt-4 h-full min-h-95 max-h-155 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={plotData} margin={{ top: 10, right: 24, left: 8, bottom: 10 }}>
            <CartesianGrid stroke="#333" strokeDasharray="3 3" />
            <XAxis dataKey="date" stroke="#a3a3a3" tick={{ fontSize: 12 }}
              ticks={januaryTicks.length > 0 ? januaryTicks : undefined}
              tickFormatter={(value: string) => value.slice(0, 4)}
              height={46}
              label={{
                value: "Year",
                fontSize: 13,
                fill: "#a3a3a3",
                position: "insideBottom",
              }}
            />

            {hasPriceAxis && (
              <YAxis
                yAxisId="price"
                stroke="#a3a3a3"
                tick={{ fontSize: 12 }}
                label={{
                  value: "USD / liter",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#a3a3a3",
                  fontSize: 13,
                }}
              />
            )}

            {hasCpiAxis && (
              <YAxis
                yAxisId="cpi"
                orientation={hasPriceAxis ? "right" : "left"}
                domain={cpiDomain ?? ["auto", "auto"]}
                ticks={cpiTicks}
                tickFormatter={(val: number) =>
                  Number.isInteger(val) ? String(val) : val.toFixed(1)
                }
                stroke="#38bdf8"
                tick={{ fontSize: 12 }}
                label={{
                  value: "CPI / HICP",
                  angle: hasPriceAxis ? 90 : -90,
                  position: hasPriceAxis ? "insideRight" : "insideLeft",
                  fill: "#38bdf8",
                  fontSize: 12,
                }}
              />
            )}

            <Tooltip
              contentStyle={{
                backgroundColor: "#171717",
                borderColor: "#404040",
                color: "#ffffff",
              }}
            />
            <Legend wrapperStyle={{ fontSize: '13px' }} />

            {series.map((s, index) => (
              <Line
                key={s.key}
                yAxisId={s.yAxisId}
                type="monotone"
                dataKey={s.key}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
                strokeDasharray={s.yAxisId === "cpi" ? "5 5" : undefined}
                dot={false}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-auto flex justify-end">
        <Button
          onClick={() => exportPlotDataToCsv(plotData, series)}
          className="p-2"
        >
          Export to CSV
        </Button>
      </div>
    </>
  );
}