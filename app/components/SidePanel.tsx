"use client";

import { Country } from "../types/types";
import { Button } from "./ui/Button";

interface SidePanelProps {
  countries: Country[];
  onRemoveOne: (code: string, name: string) => void;
  onRemoveAll: () => void;
}

export function SidePanel({
  countries,
  onRemoveOne,
  onRemoveAll
} : SidePanelProps) {
  const countriesPresent = countries.length > 0;
  const noCountriesMessage = "Please select some countries first.";

  return (
    <nav className="absolute top-4 left-4 bottom-4 w-72 z-10 rounded-xl border border-white/10 bg-[#151515]/90 text-white p-3">
      <h2 className="text-lg font-semibold m-1">
        Data Analysis
      </h2>

      <div className="m-1">
        <p className={`${!countriesPresent ? "text-gray-400" : "text-gray-200"}`}>
          {!countriesPresent ? "No countries selected." : `${countries.length} ${countries.length > 1 ? "countries" : "country"} selected.`}
        </p>
      </div>

      <div className="flex items-center gap-2 w-full">
        <Button
          isActive = {countriesPresent}
          onClickDo={() => {
            if (countriesPresent) onRemoveAll();
          }}
          disabledTooltip={noCountriesMessage}
          className="flex-1"
        >
          Show list
        </Button>
        <Button
          isActive = {countriesPresent}
          onClickDo={() => {
            if (countriesPresent) onRemoveAll();
          }}
          disabledTooltip={noCountriesMessage}
          className="flex-1"
        >
          Clear all
        </Button>
      </div>
    </nav>
  )
}
