"use client";

import { useState } from "react";
import { WorldMap } from "./WorldMap";
import { SidePanel } from "./SidePanel";
import { Country } from "../types/types"
import { PopupWindow } from "./ui/PopupWindow";
import { Button } from "./ui/Button";
import { CountryFlag } from "./ui/CountryFlag";
import { DataChart } from "./ui/DataChart";

import styles from "../css/WorldMap.module.css";

export function PageWrapper() {
  const [selected, setSelected] = useState<Record<string, Country>>({});
  const [analysisOptions, setAnalysisOptions] = useState<string[]>(["", "", ""]);

  const [showCountriesList, setShowCountriesList] = useState<boolean>(false);
  const [showDataPlot, setShowDataPlot] = useState<boolean>(false);

  function toggleOne(code: string, name: string) {
    setSelected((prev) => {
      const next = { ...prev };
      if (next[code]) {
        delete next[code];
      } else {
        next[code] = { code, name };
      }
      return next;
    });
  }

  function toggleMany(countries: Country[]) {
    if (countries.length === 0) return;

    setSelected((prev) => {
      const next = { ...prev };
      const allSelected = countries.every((c) => Boolean(next[c.code]));

      for (const c of countries) {
        if (allSelected) {
          delete next[c.code];
        } else {
          next[c.code] = { code: c.code, name: c.name };
        }
      }

      return next;
    });
  };

  function removeAll() {
    setSelected({})
  };

  function updateAnalysisOption(index: number, value: string) {
    setAnalysisOptions((current) =>
      current.map((selected, i) => (i === index ? value : selected))
    );
  }

  const sortedCountries = Object.values(selected).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <div className={`relative h-dvh w-screen overflow-hidden bg-[#080808] ${styles.map}`}>
      <WorldMap
        selected={selected}
        onToggleOne={toggleOne}
        onToggleMany={toggleMany}
      />
      <SidePanel
        countries={sortedCountries}
        onRemoveAll={removeAll}
        analysisOptions={analysisOptions}
        onAnalysisOptionChange={updateAnalysisOption}
        onShowCountriesList={setShowCountriesList}
        onShowDataPlot={setShowDataPlot}
      />
      {/* List of selected countries */}
      <PopupWindow
        isVisible={showCountriesList}
        onVisibilityChange={setShowCountriesList}
      >
        <p className="text-xl font-semibold">Selected countries</p>
        <ul className="flex-1 min-h-0 overflow-y-auto mt-4">
          {sortedCountries.length > 0 && (
            sortedCountries.map((c) => (
              <li
                key={c.code}
                className="flex items-center justify-between border border-white/20 rounded-lg bg-[#252525] m-2"
              >
                <div className="flex items-center justify-start">
                  <CountryFlag code={c.code} className="p-4 ml-4" />
                  <p className="ml-8 font-semibold">{c.name}</p>
                </div>
                <Button
                  onClick={() => toggleOne(c.code, c.name)}
                  className="p-2 mr-2"
                >
                  Remove
                </Button>
              </li>
            ))
          )}
        </ul>
      </PopupWindow>

      {/* Plot of selected data */}
      <PopupWindow
        isVisible={showDataPlot}
        onVisibilityChange={setShowDataPlot}
        size="plot"
      >
        <DataChart
          isOpen={showDataPlot}
          countries={sortedCountries}
          analysisOptions={analysisOptions}
        />
      </PopupWindow>
    </div>
  );
}