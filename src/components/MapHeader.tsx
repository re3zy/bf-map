import React, { memo } from 'react';

interface MapHeaderProps {
  title: string;
  breadcrumb?: {
    national: string;
    state: string;
  };
}

const MapHeader: React.FC<MapHeaderProps> = ({ title, breadcrumb }) => {
  return (
    <div className="px-6 pt-6 pb-4">
      {/* Breadcrumb navigation for state view */}
      {breadcrumb && (
        <div className="flex items-center gap-2 text-sm mb-2">
          <span className="text-[#F7941D] font-medium">{breadcrumb.national}</span>
          <span className="text-gray-400">&lt;</span>
          <span className="text-gray-600">{breadcrumb.state}</span>
        </div>
      )}
      
      {/* Header with logo */}
      <div className="flex items-center gap-3 mb-2">
        <div className="text-[#F7941D]">
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 40 40" 
            fill="currentColor"
          >
            {/* Stylized paw/people icon like Best Friends logo */}
            <circle cx="20" cy="28" r="8" />
            <circle cx="10" cy="18" r="5" />
            <circle cx="30" cy="18" r="5" />
            <circle cx="20" cy="8" r="5" />
          </svg>
        </div>
        <span className="text-[#F7941D] font-medium text-lg">Pet Lifesaving Dashboard</span>
      </div>
      
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
    </div>
  );
};

export default memo(MapHeader);

