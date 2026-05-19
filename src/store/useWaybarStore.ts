import { create } from 'zustand';

interface ModuleConfig {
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

interface Theme {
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

export const useWaybarStore = create<WaybarState>(() => ({
  layout: defaultLayout,
  modules: defaultModules,
  theme: defaultTheme,
}));
