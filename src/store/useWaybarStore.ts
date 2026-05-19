import { create } from 'zustand';

export type Zone = 'modules-left' | 'modules-center' | 'modules-right';

export interface ModuleConfig {
  format?: string;
  'tooltip-format'?: string;
  'format-icons'?: string[];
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

export interface Theme {
  backgroundColor: string;
  textColor: string;
  accentColor: string;
  borderRadius: string;
  modulePadding: string;
  margin: string;
}

interface WaybarState {
  layout: Layout;
  modules: Record<string, ModuleConfig>;
  theme: Theme;
  selectedModule: string | null;
  addModule: (moduleKey: string, zone: Zone) => void;
  removeModule: (moduleKey: string, zone: Zone) => void;
  moveModule: (moduleKey: string, fromZone: Zone, toZone: Zone, toIndex: number) => void;
  setSelectedModule: (moduleId: string | null) => void;
  updateThemeProperty: <K extends keyof Theme>(key: K, value: Theme[K]) => void;
  updateModuleProperty: (moduleId: string, key: string, value: unknown) => void;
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
  borderRadius: '8px',
  modulePadding: '0 10px',
  margin: '5px 10px',
};

export const useWaybarStore = create<WaybarState>((set) => ({
  layout: { ...defaultLayout, 'modules-left': [...defaultLayout['modules-left']], 'modules-center': [...defaultLayout['modules-center']], 'modules-right': [...defaultLayout['modules-right']] },
  modules: { ...defaultModules },
  theme: { ...defaultTheme },
  selectedModule: null,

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
}));
