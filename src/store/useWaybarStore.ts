import { create } from 'zustand';

export type Zone = 'modules-left' | 'modules-center' | 'modules-right';

export interface ModuleConfig {
  format?: string;
  'tooltip-format'?: string;
  'format-icons'?: string[];
  exec?: string;
  interval?: number;
  'return-type'?: string;
  states?: { warning?: number; critical?: number };
  [key: string]: unknown;
}

interface Layout {
  layer: 'top' | 'bottom';
  position: 'top' | 'bottom';
  height: number;
  spacing: number;
  'modules-left': string[];
  'modules-center': string[];
  'modules-right': string[];
}

export type BarStyle = 'solid' | 'floating';

export interface Theme {
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  radiusTopLeft: number;
  radiusTopRight: number;
  radiusBottomRight: number;
  radiusBottomLeft: number;
  modulePadding: string;
  margin: string;
  barStyle: BarStyle;
  shadowColor: string;
  shadowSpread: number;
  borderWidth: number;
  borderColor: string;
  batteryWarningColor?: string;
  batteryCriticalColor?: string;
}

interface WaybarState {
  layout: Layout;
  modules: Record<string, ModuleConfig>;
  theme: Theme;
  selectedModule: string | null;
  customModuleNames: string[];
  addModule: (moduleKey: string, zone: Zone) => void;
  removeModule: (moduleKey: string, zone: Zone) => void;
  moveModule: (moduleKey: string, fromZone: Zone, toZone: Zone, toIndex: number) => void;
  setSelectedModule: (moduleId: string | null) => void;
  updateThemeProperty: <K extends keyof Theme>(key: K, value: Theme[K]) => void;
  updateModuleProperty: (moduleId: string, key: string, value: unknown) => void;
  registerCustomModule: (name: string) => void;
}

const defaultModules: Record<string, ModuleConfig> = {
  clock: {
    format: '{:%H:%M}',
    'tooltip-format': '<big>{:%Y %B}</big>\n<tt><small>{calendar}</small></tt>',
  },
  pulseaudio: {
    format: '{volume}% {icon}',
    'format-icons': ['', '', ''],
  },
};

const defaultLayout: Layout = {
  layer: 'top',
  position: 'top',
  height: 30,
  spacing: 4,
  'modules-left': ['hyprland/workspaces', 'custom/media'],
  'modules-center': ['clock'],
  'modules-right': ['pulseaudio', 'network', 'battery', 'tray'],
};

const defaultTheme: Theme = {
  backgroundColor: '#1e1e2e',
  textColor: '#cdd6f4',
  accentColor: '#89b4fa',
  radiusTopLeft: 8,
  radiusTopRight: 8,
  radiusBottomRight: 8,
  radiusBottomLeft: 8,
  modulePadding: '0 10px',
  margin: '5px 10px',
  barStyle: 'solid',
  shadowColor: '#89b4fa',
  shadowSpread: 8,
  borderWidth: 0,
  borderColor: '#89b4fa',
  batteryWarningColor: '#f9e2af',
  batteryCriticalColor: '#f38ba8',
};

export const useWaybarStore = create<WaybarState>((set) => ({
  layout: { ...defaultLayout, 'modules-left': [...defaultLayout['modules-left']], 'modules-center': [...defaultLayout['modules-center']], 'modules-right': [...defaultLayout['modules-right']] },
  modules: { ...defaultModules },
  theme: { ...defaultTheme },
  selectedModule: null,
  customModuleNames: [],

  addModule: (moduleKey, zone) =>
    set((state) => ({
      layout: {
        ...state.layout,
        [zone]: [...state.layout[zone], moduleKey],
      },
    })),

  removeModule: (moduleKey, zone) =>
    set((state) => ({
      layout: {
        ...state.layout,
        [zone]: state.layout[zone].filter((k) => k !== moduleKey),
      },
    })),

  moveModule: (moduleKey, fromZone, toZone, toIndex) =>
    set((state) => {
      const source = [...state.layout[fromZone]];
      const idx = source.indexOf(moduleKey);
      if (idx === -1) return state;
      source.splice(idx, 1);

      const target = fromZone === toZone ? source : [...state.layout[toZone]];
      const insertAt = Math.min(toIndex, target.length);
      target.splice(insertAt, 0, moduleKey);

      if (fromZone === toZone) {
        return {
          layout: {
            ...state.layout,
            [fromZone]: target,
          },
        };
      }

      return {
        layout: {
          ...state.layout,
          [fromZone]: source,
          [toZone]: target,
        },
      };
    }),

  setSelectedModule: (moduleId) =>
    set({ selectedModule: moduleId }),

  updateThemeProperty: (key, value) =>
    set((state) => ({
      theme: { ...state.theme, [key]: value },
    })),

  updateModuleProperty: (moduleId, key, value) =>
    set((state) => {
      const mod = state.modules[moduleId];
      if (!mod) return state;
      return {
        modules: {
          ...state.modules,
          [moduleId]: { ...mod, [key]: value },
        },
      };
    }),

  registerCustomModule: (name) =>
    set((state) => {
      const key = `custom/${name}`;
      if (state.modules[key]) return state;
      return {
        customModuleNames: [...state.customModuleNames, name],
        modules: {
          ...state.modules,
          [key]: {
            exec: `~/.config/waybar/scripts/${name}.sh`,
            interval: 60000,
            'return-type': 'json',
            format: '{}',
          },
        },
      };
    }),
}));
