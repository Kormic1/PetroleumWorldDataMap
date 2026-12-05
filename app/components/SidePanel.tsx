"use client";

import { Country } from "../types/types";
import { Button } from "./ui/Button";

interface SidePanelProps {
  countries: Country[];
  onRemoveAll: () => void;
  onShowCountriesList: (isVisible: boolean) => void;
}

export function SidePanel({
  countries,
  onRemoveAll,
  onShowCountriesList
} : SidePanelProps) {
  const countriesPresent = countries.length > 0;
  const noCountriesMessage = "Please select some countries first.";

  return (
    <nav className="absolute top-4 left-4 bottom-4 w-1/6 z-10 rounded-xl border border-white/10 bg-[#151515]/90 text-white p-4">
      <h2 className="text-lg font-semibold">
        Data Analysis
      </h2>

      <div>
        <p className={`${!countriesPresent ? "text-gray-400" : "text-gray-200"}`}>
          {!countriesPresent ? "No countries selected." : `${countries.length} ${countries.length > 1 ? "countries" : "country"} selected.`}
        </p>
      </div>

      <div className="flex items-center gap-2 w-full">
        <Button
          isActive = {countriesPresent}
          onClickDo={() => {
            if (countriesPresent) onShowCountriesList(true);
          }}
          disabledTooltip={noCountriesMessage}
          className="flex-1"
        >
          Show selected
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
      <p className="font-semibold mt-6">
        Choose types of data
      </p>
    </nav>
  )
}
