"use client";

import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { SelectedCountry } from "./SidePanel";

interface WorldMapProps {
  countries: Record<string, SelectedCountry>;
  toggleCountry: (code: string, name: string) => void;
}

const GEO_URL = "/geoBoundariesCGAZ_ADM0.json"

export function WorldMap({
  countries,
  toggleCountry
} : WorldMapProps) {
  return (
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
                  const isSelected = Boolean(countries[code]);
                  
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
  );
}
