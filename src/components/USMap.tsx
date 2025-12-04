import React, { memo } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import { ShelterData, NoKillStatus } from '../types/sigma';
import MapLegend from './MapLegend';
import MapHeader from './MapHeader';

// US TopoJSON URL
const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// Color mapping for No-Kill status
const STATUS_COLORS: Record<NoKillStatus, string> = {
  'No-Kill': '#F7941D',
  'Nearly No-Kill': '#FBBC8F',
  'Not No-Kill or Unknown': '#6B7280',
};

interface USMapProps {
  shelters: ShelterData[];
}

const USMap: React.FC<USMapProps> = ({ shelters }) => {
  return (
    <div className="flex flex-col h-full w-full">
      <MapHeader title="National Overview" />
      
      <div className="flex-1 relative">
        <ComposableMap
          projection="geoAlbersUsa"
          projectionConfig={{
            scale: 1000,
          }}
          style={{
            width: '100%',
            height: '100%',
          }}
        >
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#FFFFFF"
                  stroke="#D1D5DB"
                  strokeWidth={0.5}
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
                r={4}
                fill={STATUS_COLORS[shelter.noKillStatus]}
                stroke="#FFFFFF"
                strokeWidth={0.5}
                style={{ cursor: 'default' }}
              />
            </Marker>
          ))}
        </ComposableMap>
      </div>
      
      <MapLegend />
    </div>
  );
};

export default memo(USMap);

