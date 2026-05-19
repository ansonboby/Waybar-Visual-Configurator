import { useDraggable } from '@dnd-kit/core';
import { useWaybarStore, type Zone } from '../store/useWaybarStore';
import {
  Clock,
  Volume2,
  Wifi,
  BatteryFull,
  Columns3,
  Music,
  Disc3,
  Smartphone,
  Eye,
  Thermometer,
  Cpu,
  HardDrive,
} from 'lucide-react';

interface PaletteItem {
  key: string;
  label: string;
  icon: React.ReactNode;
}

const ALL_MODULES: PaletteItem[] = [
  { key: 'hyprland/workspaces', label: 'Workspaces', icon: <Columns3 size={14} /> },
  { key: 'clock', label: 'Clock', icon: <Clock size={14} /> },
  { key: 'pulseaudio', label: 'PulseAudio', icon: <Volume2 size={14} /> },
  { key: 'network', label: 'Network', icon: <Wifi size={14} /> },
  { key: 'battery', label: 'Battery', icon: <BatteryFull size={14} /> },
  { key: 'custom/media', label: 'Media', icon: <Music size={14} /> },
  { key: 'tray', label: 'System Tray', icon: <Disc3 size={14} /> },
  { key: 'custom/notification', label: 'Notifications', icon: <Smartphone size={14} /> },
  { key: 'idle_inhibitor', label: 'Idle Inhibitor', icon: <Eye size={14} /> },
  { key: 'temperature', label: 'Temperature', icon: <Thermometer size={14} /> },
  { key: 'cpu', label: 'CPU', icon: <Cpu size={14} /> },
  { key: 'memory', label: 'Memory', icon: <HardDrive size={14} /> },
];

function DraggableModule({ item }: { item: PaletteItem }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${item.key}`,
    data: { source: 'palette', module: item.key },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-grab active:cursor-grabbing text-xs font-medium transition-all duration-150 shadow-sm ${
        isDragging
          ? 'opacity-40 ring-2 ring-[#89b4fa] shadow-lg shadow-[#89b4fa]/10'
          : 'bg-[#23232f] hover:bg-[#2d2d3d] hover:-translate-y-0.5 hover:shadow-md border border-white/[0.06]'
      }`}
    >
      <span className="text-[#89b4fa] flex items-center justify-center w-4 h-4">{item.icon}</span>
      <span className="leading-none mt-px">{item.label}</span>
    </div>
  );
}

export default function Palette() {
  const layout = useWaybarStore((s) => s.layout);
  const zones: Zone[] = ['modules-left', 'modules-center', 'modules-right'];
  const assigned = new Set(zones.flatMap((z) => layout[z]));

  const available = ALL_MODULES.filter((m) => !assigned.has(m.key));

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086] mb-3 px-1 shrink-0">
        Available Modules
      </h2>
      <div className="flex flex-col gap-1.5 overflow-y-auto flex-1 pr-1">
        {available.length === 0 && (
          <p className="text-xs text-[#585b70] px-1 italic">All modules are in use.</p>
        )}
        {available.map((item) => (
          <DraggableModule key={item.key} item={item} />
        ))}
      </div>
    </div>
  );
}
