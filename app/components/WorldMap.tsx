"use client";

import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import styles from "./WorldMap.module.css"
import SidePanel from "./SidePanel";

const GEO_URL = "/geoBoundariesCGAZ_ADM0.json"

export default function WorldMap() {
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
                {geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    tabIndex={-1}
                    geography={geo}
                  />
                ))}
                <path
                  d={borders?.svgPath || ""}
                />
              </>
            )}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <SidePanel />
    </div>
  );
}