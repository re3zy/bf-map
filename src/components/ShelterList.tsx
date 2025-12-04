import React, { useState, useMemo, memo } from 'react';
import { ShelterData, NoKillStatus } from '../types/sigma';

// Color mapping for No-Kill status
const STATUS_COLORS: Record<NoKillStatus, string> = {
  'No-Kill': '#F7941D',
  'Nearly No-Kill': '#FBBC8F',
  'Not No-Kill or Unknown': '#6B7280',
};

interface ShelterListProps {
  shelters: ShelterData[];
  stateCode: string;
}

const ShelterList: React.FC<ShelterListProps> = ({ shelters, stateCode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(true);

  // Filter shelters based on search term
  const filteredShelters = useMemo(() => {
    if (!searchTerm.trim()) {
      return shelters;
    }
    const term = searchTerm.toLowerCase();
    return shelters.filter(
      (shelter) =>
        shelter.name.toLowerCase().includes(term) ||
        shelter.city.toLowerCase().includes(term) ||
        shelter.displayName.toLowerCase().includes(term)
    );
  }, [shelters, searchTerm]);

  // Sort shelters alphabetically by display name
  const sortedShelters = useMemo(() => {
    return [...filteredShelters].sort((a, b) => 
      a.displayName.localeCompare(b.displayName)
    );
  }, [filteredShelters]);

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Choose a shelter:
        </label>
        
        {/* Dropdown header */}
        <div 
          className="border border-gray-300 rounded-t px-3 py-2 bg-white cursor-pointer flex justify-between items-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-sm text-gray-600">
            Search by typing in a city or shelter name below
          </span>
          <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
            ▲
          </span>
        </div>
        
        {/* Search input */}
        {isOpen && (
          <div className="border-x border-gray-300">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder=""
              className="w-full px-3 py-2 border-b border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#F7941D] text-sm"
            />
          </div>
        )}
      </div>
      
      {/* Shelter list */}
      {isOpen && (
        <div className="flex-1 overflow-y-auto border border-gray-300 rounded-b bg-white">
          {sortedShelters.length === 0 ? (
            <div className="px-3 py-4 text-sm text-gray-500 text-center">
              No shelters found matching your search.
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {sortedShelters.map((shelter) => (
                <li
                  key={shelter.id}
                  className="px-3 py-2 hover:bg-gray-50 cursor-default flex items-center gap-2"
                >
                  <div 
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: STATUS_COLORS[shelter.noKillStatus] }}
                  />
                  <span className="text-sm text-gray-900 truncate">
                    {shelter.displayName || `${shelter.name} | ${shelter.city}, ${stateCode}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default memo(ShelterList);

