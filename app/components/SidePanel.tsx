"use client";

import { Country } from "../types/types";
import { Button } from "./ui/Button";
import { DropdownMenu } from "./ui/DropdownMenu";

interface SidePanelProps {
  countries: Country[];
  onRemoveAll: () => void;
  analysisOptions: string[];
  onAnalysisOptionChange: (index: number, value: string) => void;
  onShowCountriesList: (isVisible: boolean) => void;
  onShowDataPlot: (isVisible: boolean) => void;
}

export function SidePanel({
  countries,
  onRemoveAll,
  analysisOptions,
  onAnalysisOptionChange,
  onShowCountriesList,
  onShowDataPlot
} : SidePanelProps) {
  const areCountriesPresent = countries.length > 0;
  const noCountriesMessage = "Please select some countries.";

  const areSettingsPresent = !analysisOptions.every(option => option === "") && areCountriesPresent;
  const missingSettingsMessage = "Please select some countries and types of data.";

  return (
    <nav className="flex flex-col absolute top-4 left-4 bottom-4 w-1/6 z-10 rounded-xl border border-white/10 bg-[#151515]/90 text-white p-4">
      <h2 className="text-lg font-semibold mb-4">
        Data Analysis
      </h2>

      <div>
        <p className={`${!areCountriesPresent ? "text-gray-400" : "text-gray-200"}`}>
          {!areCountriesPresent ? "No countries selected." : `${countries.length} ${countries.length > 1 ? "countries" : "country"} selected.`}
        </p>
      </div>

      <div className="flex items-center gap-4 w-full mt-2">
        <Button
          isActive = {areCountriesPresent}
          onClick={() => {
            if (areCountriesPresent) onShowCountriesList(true);
          }}
          disabledTooltip={noCountriesMessage}
          className="flex-1 py-2"
        >
          Show selected
        </Button>
        <Button
          isActive = {areCountriesPresent}
          onClick={() => {
            if (areCountriesPresent) onRemoveAll();
          }}
          disabledTooltip={noCountriesMessage}
          className="flex-1 py-2"
        >
          Clear all
        </Button>
      </div>
      
      <hr style={{color: "gray"}} className="my-6" />

      <p className="font-semibold mb-2">
        Types of data for analysis
      </p>
      {analysisOptions.map((value, index) => (
        <div key={index} className="flex items-center gap-4 w-full mt-2 ml-4">
          <p className="font-bold">
            {index + 1}.
          </p>
          <DropdownMenu
            key={index}
            value={value}
            onChange={(nextValue) => onAnalysisOptionChange(index, nextValue)}
          >
            <option key={1} value="">Select an option</option>
            <option key={2} value="petrol">Petrol</option>
            <option key={3} value="diesel">Diesel</option>
            <option key={4} value="cpi">CPI / HICP</option>
            <option key={5} value="brent">Brent oil</option>
            <option key={6} value="wti">WTI oil</option>
          </DropdownMenu>
        </div>
      ))}

      <hr style={{color: "gray"}} className="my-6"/>

      <div className="flex justify-end items-end">
        <Button
          isActive={areSettingsPresent}
          disabledTooltip={missingSettingsMessage}
          onClick={() => {
            if (areSettingsPresent) onShowDataPlot(true);
          }}
          className="p-3 mr-2"
        >
          Perform analysis
        </Button>
      </div>
    </nav>
  )
}
