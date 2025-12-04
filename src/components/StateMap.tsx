import React, { memo, useMemo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import { ShelterData, NoKillStatus } from '../types/sigma';
import MapLegend from './MapLegend';
import MapHeader from './MapHeader';
import ShelterList from './ShelterList';

// US TopoJSON URL
const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// Color mapping for No-Kill status
const STATUS_COLORS: Record<NoKillStatus, string> = {
  'No-Kill': '#F7941D',
  'Nearly No-Kill': '#FBBC8F',
  'Not No-Kill or Unknown': '#6B7280',
};

// State FIPS codes mapping
const STATE_FIPS: Record<string, string> = {
  AL: '01', AK: '02', AZ: '04', AR: '05', CA: '06',
  CO: '08', CT: '09', DE: '10', DC: '11', FL: '12',
  GA: '13', HI: '15', ID: '16', IL: '17', IN: '18',
  IA: '19', KS: '20', KY: '21', LA: '22', ME: '23',
  MD: '24', MA: '25', MI: '26', MN: '27', MS: '28',
  MO: '29', MT: '30', NE: '31', NV: '32', NH: '33',
  NJ: '34', NM: '35', NY: '36', NC: '37', ND: '38',
  OH: '39', OK: '40', OR: '41', PA: '42', RI: '44',
  SC: '45', SD: '46', TN: '47', TX: '48', UT: '49',
  VT: '50', VA: '51', WA: '53', WV: '54', WI: '55',
  WY: '56', PR: '72',
};

// State-specific projection configurations for better centering
const STATE_PROJECTIONS: Record<string, { center: [number, number]; scale: number }> = {
  AK: { center: [-154, 64], scale: 800 },
  HI: { center: [-157, 20], scale: 3000 },
  CA: { center: [-119.5, 37.5], scale: 2200 },
  TX: { center: [-99.5, 31.5], scale: 2000 },
  FL: { center: [-83, 28], scale: 3000 },
  NY: { center: [-75.5, 43], scale: 4000 },
  PA: { center: [-77.5, 41], scale: 5000 },
  IL: { center: [-89, 40], scale: 4000 },
  OH: { center: [-82.5, 40], scale: 5000 },
  GA: { center: [-83.5, 32.5], scale: 4000 },
  NC: { center: [-79.5, 35.5], scale: 4000 },
  MI: { center: [-85, 44.5], scale: 3000 },
  NJ: { center: [-74.5, 40], scale: 8000 },
  VA: { center: [-79, 37.5], scale: 4500 },
  WA: { center: [-120.5, 47.5], scale: 4000 },
  AZ: { center: [-111.5, 34], scale: 3500 },
  MA: { center: [-71.5, 42], scale: 8000 },
  TN: { center: [-86, 36], scale: 4500 },
  IN: { center: [-86, 40], scale: 5000 },
  MO: { center: [-92.5, 38.5], scale: 4000 },
  MD: { center: [-77, 39], scale: 7000 },
  WI: { center: [-89.5, 44.5], scale: 4000 },
  CO: { center: [-105.5, 39], scale: 4000 },
  MN: { center: [-94.5, 46], scale: 3500 },
  SC: { center: [-81, 34], scale: 5000 },
  AL: { center: [-86.5, 33], scale: 4500 },
  LA: { center: [-92, 31], scale: 4500 },
  KY: { center: [-85.5, 37.5], scale: 5000 },
  OR: { center: [-120.5, 44], scale: 3500 },
  OK: { center: [-97.5, 35.5], scale: 4000 },
  CT: { center: [-72.7, 41.6], scale: 12000 },
  UT: { center: [-111.5, 39], scale: 4000 },
  IA: { center: [-93.5, 42], scale: 4500 },
  NV: { center: [-117, 39], scale: 3000 },
  AR: { center: [-92.5, 35], scale: 5000 },
  MS: { center: [-89.5, 33], scale: 4500 },
  KS: { center: [-98.5, 38.5], scale: 4000 },
  NM: { center: [-106, 34.5], scale: 3500 },
  NE: { center: [-100, 41.5], scale: 3500 },
  WV: { center: [-80.5, 38.5], scale: 5500 },
  ID: { center: [-114.5, 45], scale: 3000 },
  ME: { center: [-69, 45], scale: 4000 },
  NH: { center: [-71.5, 44], scale: 6000 },
  RI: { center: [-71.5, 41.7], scale: 18000 },
  MT: { center: [-110, 47], scale: 3000 },
  DE: { center: [-75.5, 39], scale: 10000 },
  SD: { center: [-100, 44.5], scale: 4000 },
  ND: { center: [-100.5, 47.5], scale: 4000 },
  VT: { center: [-72.7, 44], scale: 7000 },
  WY: { center: [-107.5, 43], scale: 3500 },
  PR: { center: [-66.5, 18.2], scale: 8000 },
  DC: { center: [-77, 38.9], scale: 50000 },
};

interface StateMapProps {
  shelters: ShelterData[];
  stateCode: string;
  stateName: string;
}

const StateMap: React.FC<StateMapProps> = ({ shelters, stateCode, stateName }) => {
  const stateFips = STATE_FIPS[stateCode];
  
  // Get projection config for this state, or use defaults
  const projectionConfig = useMemo(() => {
    return STATE_PROJECTIONS[stateCode] || { center: [-96, 38], scale: 4000 };
  }, [stateCode]);

  return (
    <div className="flex flex-col h-full w-full">
      <MapHeader 
        title={stateName} 
        breadcrumb={{ national: 'National', state: stateCode }}
      />
      
      <div className="flex-1 flex min-h-0">
        {/* Shelter list on the left */}
        <div className="w-[400px] flex-shrink-0 p-4 overflow-hidden flex flex-col">
          <ShelterList shelters={shelters} stateCode={stateCode} />
        </div>
        
        {/* Map on the right */}
        <div className="flex-1 relative">
          <ComposableMap
            projection="geoMercator"
            projectionConfig={{
              center: projectionConfig.center,
              scale: projectionConfig.scale,
            }}
            style={{
              width: '100%',
              height: '100%',
            }}
          >
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies
                  .filter((geo) => geo.id === stateFips)
                  .map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#FFFFFF"
                      stroke="#D1D5DB"
                      strokeWidth={1}
                      style={{
                        default: { outline: 'none' },
                        hover: { outline: 'none' },
                        pressed: { outline: 'none' },
                      }}
                    />
                  ))
              }
            </Geographies>
            
            {shelters.map((shelter) => (
              <Marker
                key={shelter.id}
                coordinates={[shelter.longitude, shelter.latitude]}
              >
                <circle
                  r={6}
                  fill={STATUS_COLORS[shelter.noKillStatus]}
                  stroke="#FFFFFF"
                  strokeWidth={1}
                  style={{ cursor: 'default' }}
                />
              </Marker>
            ))}
          </ComposableMap>
        </div>
      </div>
      
      <MapLegend />
    </div>
  );
};

export default memo(StateMap);

