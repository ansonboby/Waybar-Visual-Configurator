import { useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useWaybarStore, type Zone } from '../store/useWaybarStore';
import {
  Columns3,
  Clock,
  Volume2,
  Wifi,
  BatteryFull,
  Music,
  MoreHorizontal,
  X,
} from 'lucide-react';

const ZONE_LABELS: Record<Zone, string> = {
  'modules-left': 'Left',
  'modules-center': 'Center',
  'modules-right': 'Right',
};

const moduleIcons: Record<string, React.ReactNode> = {
  'hyprland/workspaces': <Columns3 size={12} />,
  clock: <Clock size={12} />,
  pulseaudio: <Volume2 size={12} />,
  network: <Wifi size={12} />,
  battery: <BatteryFull size={12} />,
  'custom/media': <Music size={12} />,
  tray: <MoreHorizontal size={12} />,
};

interface SortableModuleProps {
  id: string;
  zone: Zone;
  onRemove: () => void;
}

function SortableModule({ id, zone, onRemove }: SortableModuleProps) {
  const selectedModule = useWaybarStore((s) => s.selectedModule);
  const setSelectedModule = useWaybarStore((s) => s.setSelectedModule);
  const isSelected = selectedModule === id;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    data: { source: 'builder', zone, module: id },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const label = id.split('/').pop()?.replace(/-/g, ' ') ?? id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedModule(isSelected ? null : id);
      }}
      className={`group flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-mono cursor-grab active:cursor-grabbing select-none whitespace-nowrap transition-all duration-150 border ${
        isDragging
          ? 'opacity-40 ring-2 ring-white/20 z-50 border-white/20'
          : isSelected
            ? 'border-[#7aa2f7] bg-[rgba(122,162,247,0.08)]'
            : 'bg-[#1e2030] border-[rgba(255,255,255,0.08)] text-zinc-300 hover:border-[rgba(122,162,247,0.35)]'
      }`}
    >
      <span className="text-zinc-400 shrink-0 flex items-center justify-center w-4 h-4">{moduleIcons[id] ?? null}</span>
      <span className="truncate max-w-[100px] leading-none mt-px">{label}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="shrink-0 opacity-0 group-hover:opacity-100 text-[#f7768e] transition-all ml-1"
      >
        <X size={10} />
      </button>
    </div>
  );
}

interface DropZoneProps {
  zone: Zone;
}

function DropZone({ zone }: DropZoneProps) {
  const items = useWaybarStore((s) => s.layout[zone]);
  const removeModule = useWaybarStore((s) => s.removeModule);

  const { setNodeRef, isOver } = useDroppable({
    id: `zone-${zone}`,
    data: { zone },
  });

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">
          {ZONE_LABELS[zone]}
        </span>
        <span className="text-[10px] font-mono bg-[rgba(122,162,247,0.1)] text-[#7aa2f7] rounded-full px-2 py-0.5">
          {items.length}
        </span>
      </div>

      <SortableContext items={items} strategy={horizontalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`flex items-center flex-wrap gap-2 min-h-[48px] p-4 rounded-xl border border-dashed transition-all duration-200 ${
            isOver
              ? 'border-[rgba(122,162,247,0.25)] bg-[rgba(122,162,247,0.03)]'
              : 'border-[rgba(255,255,255,0.05)]'
          }`}
        >
          {items.length === 0 && (
            <span className="text-[11px] text-zinc-600 italic">
              Drop modules here
            </span>
          )}
          {items.map((mod) => (
            <SortableModule
              key={mod}
              id={mod}
              zone={zone}
              onRemove={() => removeModule(mod, zone)}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export default function Builder() {
  const zones: Zone[] = ['modules-left', 'modules-center', 'modules-right'];

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89] mb-4 shrink-0">
        Layout Builder
      </h2>
      <div className="flex flex-col gap-5 overflow-y-auto flex-1 pr-1">
        {zones.map((zone) => (
          <DropZone key={zone} zone={zone} />
        ))}
      </div>
    </div>
  );
}
