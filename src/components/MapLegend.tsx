import React, { memo } from 'react';

interface LegendItem {
  color: string;
  label: string;
}

const LEGEND_ITEMS: LegendItem[] = [
  { color: '#F7941D', label: 'No-Kill' },
  { color: '#FBBC8F', label: 'Nearly No-Kill' },
  { color: '#6B7280', label: 'Not No-Kill or Unknown' },
];

const MapLegend: React.FC = () => {
  return (
    <div className="flex items-center justify-center gap-8 py-4 px-6 border-t border-gray-100">
      {LEGEND_ITEMS.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div 
            className="w-4 h-4 rounded-sm"
            style={{ backgroundColor: item.color }}
          />
          <span className="text-sm text-gray-700">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default memo(MapLegend);

