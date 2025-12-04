import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { client, useConfig, useElementData } from '@sigmacomputing/plugin';
import { Button } from './components/ui/button';
import { Settings as SettingsIcon } from 'lucide-react';
import Settings, { DEFAULT_SETTINGS } from './Settings';
import USMap from './components/USMap';
import StateMap from './components/StateMap';
import { 
  SigmaConfig, 
  SigmaData, 
  PluginSettings, 
  ConfigParseError,
  ShelterData,
  NoKillStatus,
  STATE_NAMES
} from './types/sigma';
import './App.css';

// Configure the plugin editor panel with map-specific columns
client.config.configureEditorPanel([
  { name: 'source', type: 'element' },
  { name: 'stateColumn', type: 'column', source: 'source', allowMultiple: false, label: 'State Abbreviation' },
  { name: 'latitudeColumn', type: 'column', source: 'source', allowMultiple: false, label: 'Latitude' },
  { name: 'longitudeColumn', type: 'column', source: 'source', allowMultiple: false, label: 'Longitude' },
  { name: 'shelterNameColumn', type: 'column', source: 'source', allowMultiple: false, label: 'Shelter Name' },
  { name: 'cityColumn', type: 'column', source: 'source', allowMultiple: false, label: 'City' },
  { name: 'noKillStatusColumn', type: 'column', source: 'source', allowMultiple: false, label: 'No-Kill Status' },
  { name: 'shelterDisplayColumn', type: 'column', source: 'source', allowMultiple: false, label: 'Shelter Display Name' },
  { name: 'config', type: 'text', label: 'Settings Config (JSON)', defaultValue: "{}" },
  { name: 'editMode', type: 'toggle', label: 'Edit Mode' },
]);

// Mirror of theme presets for applying CSS variables after save
const PRESET_THEMES: Record<string, { name: string; colors: Record<string, string> }> = {
  light: {
    name: 'Light',
    colors: {
      '--background': '0 0% 100%',
      '--foreground': '240 10% 3.9%',
      '--card': '0 0% 100%',
      '--card-foreground': '240 10% 3.9%',
      '--popover': '0 0% 100%',
      '--popover-foreground': '240 10% 3.9%',
      '--primary': '240 9% 10%',
      '--primary-foreground': '0 0% 98%',
      '--secondary': '240 4.8% 95.9%',
      '--secondary-foreground': '240 5.9% 10%',
      '--muted': '240 4.8% 95.9%',
      '--muted-foreground': '240 3.8% 46.1%',
      '--accent': '240 4.8% 95.9%',
      '--accent-foreground': '240 5.9% 10%',
      '--destructive': '0 84.2% 60.2%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '240 5.9% 90%',
      '--input': '240 5.9% 90%',
      '--ring': '240 5.9% 10%',
    },
  },
  dark: {
    name: 'Dark',
    colors: {
      '--background': '240 10% 3.9%',
      '--foreground': '0 0% 98%',
      '--card': '240 10% 3.9%',
      '--card-foreground': '0 0% 98%',
      '--popover': '240 10% 3.9%',
      '--popover-foreground': '0 0% 98%',
      '--primary': '0 0% 98%',
      '--primary-foreground': '240 5.9% 10%',
      '--secondary': '240 3.7% 15.9%',
      '--secondary-foreground': '0 0% 98%',
      '--muted': '240 3.7% 15.9%',
      '--muted-foreground': '240 5% 64.9%',
      '--accent': '240 3.7% 15.9%',
      '--accent-foreground': '0 0% 98%',
      '--destructive': '0 62.8% 30.6%',
      '--destructive-foreground': '0 0% 98%',
      '--border': '240 3.7% 15.9%',
      '--input': '240 3.7% 15.9%',
      '--ring': '240 4.9% 83.9%',
    },
  },
};

const applyThemeFromSettings = (settings: PluginSettings): void => {
  const theme = settings.styling?.theme || 'light';
  const colors = theme === 'custom'
    ? (settings.styling?.customColors || PRESET_THEMES.light.colors)
    : (PRESET_THEMES[theme]?.colors || PRESET_THEMES.light.colors);
  Object.entries(colors).forEach(([property, value]) => {
    document.documentElement.style.setProperty(property, value);
  });
};

const App: React.FC = (): React.JSX.Element => {
  const config: SigmaConfig = useConfig();
  const sigmaData: SigmaData = useElementData(config.source || '');
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [settings, setSettings] = useState<PluginSettings>(DEFAULT_SETTINGS);

  // Parse config JSON and load settings
  useEffect(() => {
    if (config.config?.trim()) {
      try {
        const parsedConfig = JSON.parse(config.config) as Partial<PluginSettings>;
        const newSettings: PluginSettings = { ...DEFAULT_SETTINGS, ...parsedConfig };
        setSettings(newSettings);
      } catch (err) {
        const error: ConfigParseError = {
          message: 'Invalid config JSON',
          originalError: err
        };
        console.error('Config parse error:', error);
        setSettings(DEFAULT_SETTINGS);
      }
    } else {
      setSettings(DEFAULT_SETTINGS);
    }
  }, [config.config]);

  // Apply saved styling whenever settings change
  useEffect(() => {
    if (settings?.styling) {
      applyThemeFromSettings(settings);
    }
  }, [settings]);

  const handleSettingsSave = useCallback((newSettings: PluginSettings): void => {
    setSettings(newSettings);
    setShowSettings(false);
  }, []);

  const handleShowSettings = useCallback((): void => {
    setShowSettings(true);
  }, []);

  const handleCloseSettings = useCallback((): void => {
    setShowSettings(false);
  }, []);

  // Transform Sigma data into shelter data array
  const shelterData: ShelterData[] = useMemo(() => {
    if (!sigmaData || !config.stateColumn || !config.latitudeColumn || !config.longitudeColumn) {
      return [];
    }

    const states = sigmaData[config.stateColumn] || [];
    const latitudes = sigmaData[config.latitudeColumn] || [];
    const longitudes = sigmaData[config.longitudeColumn] || [];
    const names = config.shelterNameColumn ? sigmaData[config.shelterNameColumn] || [] : [];
    const cities = config.cityColumn ? sigmaData[config.cityColumn] || [] : [];
    const statuses = config.noKillStatusColumn ? sigmaData[config.noKillStatusColumn] || [] : [];
    const displayNames = config.shelterDisplayColumn ? sigmaData[config.shelterDisplayColumn] || [] : [];

    const shelters: ShelterData[] = [];
    for (let i = 0; i < states.length; i++) {
      const lat = Number(latitudes[i]);
      const lng = Number(longitudes[i]);
      
      // Skip invalid coordinates
      if (isNaN(lat) || isNaN(lng) || lat === 0 || lng === 0) {
        continue;
      }

      const status = String(statuses[i] || 'Not No-Kill or Unknown');
      let normalizedStatus: NoKillStatus = 'Not No-Kill or Unknown';
      if (status === 'No-Kill') {
        normalizedStatus = 'No-Kill';
      } else if (status === 'Nearly No-Kill') {
        normalizedStatus = 'Nearly No-Kill';
      }

      shelters.push({
        id: `shelter-${i}`,
        name: String(names[i] || ''),
        city: String(cities[i] || ''),
        state: String(states[i] || ''),
        latitude: lat,
        longitude: lng,
        noKillStatus: normalizedStatus,
        displayName: String(displayNames[i] || names[i] || '')
      });
    }

    return shelters;
  }, [sigmaData, config]);

  // Determine unique states to decide view mode
  const uniqueStates = useMemo(() => {
    const stateSet = new Set(shelterData.map(s => s.state));
    return Array.from(stateSet);
  }, [shelterData]);

  // View mode: 'national' or 'state'
  const viewMode = uniqueStates.length === 1 ? 'state' : 'national';
  const currentState = viewMode === 'state' ? uniqueStates[0] : null;
  const currentStateName = currentState ? STATE_NAMES[currentState] || currentState : null;

  // Check if required columns are configured
  const hasRequiredColumns = config.source && config.stateColumn && config.latitudeColumn && config.longitudeColumn;

  // Early return for missing source
  if (!config.source) {
    return (
      <div className="min-h-screen flex items-center justify-center p-10 bg-white">
        <div className="text-center max-w-xl">
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Pet Lifesaving Dashboard</h3>
          <p className="text-gray-600">Please select a data source to get started.</p>
        </div>
      </div>
    );
  }

  // Early return for missing required columns
  if (!hasRequiredColumns) {
    return (
      <div className="min-h-screen flex items-center justify-center p-10 bg-white">
        <div className="text-center max-w-xl">
          <h3 className="text-lg font-semibold mb-2 text-gray-900">Pet Lifesaving Dashboard</h3>
          <p className="text-gray-600">Please configure the required columns: State, Latitude, and Longitude.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-white">
      {config.editMode && (
        <Button 
          className="absolute top-5 right-5 z-10 gap-2"
          onClick={handleShowSettings}
          size="sm"
        >
          <SettingsIcon className="h-4 w-4" />
          Settings
        </Button>
      )}
      
      <div className="w-full h-screen flex flex-col">
        {viewMode === 'national' ? (
          <USMap shelters={shelterData} />
        ) : (
          <StateMap 
            shelters={shelterData} 
            stateCode={currentState!} 
            stateName={currentStateName!}
          />
        )}
      </div>

      <Settings
        isOpen={showSettings}
        onClose={handleCloseSettings}
        currentSettings={settings}
        onSave={handleSettingsSave}
        client={client}
      />
    </div>
  );
};

export default App;


