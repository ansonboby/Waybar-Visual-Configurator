import { useState } from 'react';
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
  Terminal,
  Plus,
  X,
} from 'lucide-react';

interface PaletteItem {
  key: string;
  label: string;
  icon: React.ReactNode;
}

const STATIC_MODULES: PaletteItem[] = [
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
      className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-grab active:cursor-grabbing font-mono text-[13px] text-[#a9b1d6] transition-all duration-150 ${
        isDragging
          ? 'opacity-40 ring-2 ring-white/20'
          : 'bg-transparent border border-[rgba(255,255,255,0.07)] hover:border-[rgba(122,162,247,0.25)] hover:bg-[#1e2030]'
      }`}
    >
      <span className="text-[#565f89] flex items-center justify-center w-[15px] h-[15px]">{item.icon}</span>
      <span className="leading-none mt-px">{item.label}</span>
    </div>
  );
}

export default function Palette() {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const layout = useWaybarStore((s) => s.layout);
  const customModuleNames = useWaybarStore((s) => s.customModuleNames);
  const registerCustomModule = useWaybarStore((s) => s.registerCustomModule);
  const zones: Zone[] = ['modules-left', 'modules-center', 'modules-right'];
  const assigned = new Set(zones.flatMap((z) => layout[z]));

  const customItems: PaletteItem[] = customModuleNames.map((name) => ({
    key: `custom/${name}`,
    label: name.charAt(0).toUpperCase() + name.slice(1),
    icon: <Terminal size={14} />,
  }));

  const allItems = [...STATIC_MODULES, ...customItems];
  const available = allItems.filter((m) => !assigned.has(m.key));

  const handleCreate = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    registerCustomModule(trimmed);
    setInputValue('');
    setShowInput(false);
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89] mb-4 px-1 shrink-0">
        Available Modules
      </h2>
      <div className="flex flex-col gap-2 overflow-y-auto flex-1 pr-1">
        {available.length === 0 && (
          <p className="text-xs text-zinc-600 px-1 italic">All modules are in use.</p>
        )}
        {available.map((item) => (
          <DraggableModule key={item.key} item={item} />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-white/[0.06] shrink-0">
        {showInput ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleCreate(); if (e.key === 'Escape') setShowInput(false); }}
              placeholder="e.g. weather"
              autoFocus
              className="flex-1 bg-[#1a1b26] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-xs font-mono text-zinc-200 outline-none focus:ring-2 focus:ring-[rgba(122,162,247,0.4)] focus:border-[rgba(122,162,247,0.4)] transition-all duration-150 placeholder:text-zinc-600"
            />
            <button
              onClick={() => setShowInput(false)}
              className="text-zinc-600 hover:text-zinc-300 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowInput(true)}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 bg-[#1a1b26] border border-[rgba(255,255,255,0.07)] hover:bg-[#1e2030] hover:border-[rgba(122,162,247,0.35)] hover:text-zinc-200 transition-all duration-150"
          >
            <Plus size={14} />
            Create Custom Module
          </button>
        )}
      </div>
    </div>
  );
}
