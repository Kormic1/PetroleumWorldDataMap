"use client";

import { useState } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import styles from "./WorldMap.module.css";
import { SidePanel, SelectedCountry } from "./SidePanel";

const GEO_URL = "/geoBoundariesCGAZ_ADM0.json"

export function WorldMap() {
  const [selectedCountries, setSelectedCountries] = useState<Record<string, SelectedCountry>>({});

  const toggleCountry = (code: string, name: string) => {
    setSelectedCountries(({ [code]: removed, ...rest }) =>
      removed ? rest : { ...rest, [code]: { code, name } }
    );
  };

  const clearAll = () => setSelectedCountries({});

  const sortedSelectedCountries = Object.values(selectedCountries).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <div className={`relative h-dvh w-screen overflow-hidden bg-[#080808] ${styles.map}`}>
      <ComposableMap
        className="w-full h-full"
        projection="geoEqualEarth"
        projectionConfig={{
          scale: 225,
          center: [10, 0],
        }}
      >
        <ZoomableGroup translateExtent={[[0, 0], [800, 600]]}>
          <Geographies geography={GEO_URL}>
            {({ geographies, borders }) => (
              <>
                {geographies.map((geo) => {
                  const code = String(
                    geo.properties?.shapeGroup ?? geo.id ?? geo.rsmKey
                  );
                  const name = String(
                    geo.properties?.shapeName ?? geo.properties?.name ?? code
                  );
                  const isSelected = Boolean(selectedCountries[code]);
                  
                  return (
                    <Geography
                      key={geo.rsmKey}
                      tabIndex={-1}
                      data-selected={isSelected ? "true" : "false"}
                      geography={geo}
                      onClick={() => toggleCountry(code, name)}
                    />
                  )
                })}
                <path
                  d={borders?.svgPath || ""}
                />
              </>
            )}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <SidePanel
        countries={sortedSelectedCountries}
        onClearAll={clearAll}
      />
    </div>
  );
}