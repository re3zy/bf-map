// Sigma plugin configuration types
export interface SigmaConfig {
  source?: string;
  config?: string;
  editMode?: boolean;
  // Map-specific columns
  stateColumn?: string;
  latitudeColumn?: string;
  longitudeColumn?: string;
  shelterNameColumn?: string;
  cityColumn?: string;
  noKillStatusColumn?: string;
  shelterDisplayColumn?: string;
  // Control variable example
  selectedValue?: string;
  // Action trigger example
  onValueSelect?: string;
}

// Sigma data structure - more specific typing
export interface SigmaData {
  [columnName: string]: (string | number | boolean | null)[];
}

// Shelter data interface for map components
export interface ShelterData {
  id: string;
  name: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
  noKillStatus: 'No-Kill' | 'Nearly No-Kill' | 'Not No-Kill or Unknown';
  displayName: string;
}

// No-Kill status type
export type NoKillStatus = 'No-Kill' | 'Nearly No-Kill' | 'Not No-Kill or Unknown';

// State name mapping
export const STATE_NAMES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
  CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
  KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri',
  MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey',
  NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio',
  OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
  DC: 'District of Columbia', PR: 'Puerto Rico'
};

export interface PluginSettingsStyling {
  theme: 'light' | 'dark' | 'custom';
  customColors: Record<string, string>; // CSS var values like "240 5% 10%" or "240 5% 10% / 1"
  enableDynamicTheming?: boolean;
}

// Plugin settings interface
export interface PluginSettings {
  // Example non-styling setting(s)
  title?: string;

  // Back-compat simple colors (may be overridden by styling vars)
  backgroundColor: string;
  textColor: string;

  // New styling block for theme tokens
  styling?: PluginSettingsStyling;
}

// Data information interface
export interface DataInfo {
  rowCount: number;
  columnName: string;
  hasData: boolean;
}

// Sigma client interface (based on @sigmacomputing/plugin)
export interface SigmaClient {
  config: {
    set: (config: Record<string, unknown>) => void;
    configureEditorPanel: (config: Array<{
      name: string;
      type: string;
      source?: string;
      allowMultiple?: boolean;
      label?: string;
      defaultValue?: string;
    }>) => void;
  };
}

// Settings component props with proper client typing (optional)
export interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: PluginSettings;
  onSave: (settings: PluginSettings) => void;
  client: SigmaClient;
}

// Error handling types
export interface ConfigParseError {
  message: string;
  originalError: unknown;
}

// Event handler types (kept for potential use)
export interface ColorChangeEvent {
  target: {
    value: string;
  };
}


