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
      className={`group flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-mono cursor-grab active:cursor-grabbing select-none whitespace-nowrap transition-colors ${
        isDragging
          ? 'opacity-40 ring-2 ring-[#89b4fa] z-50'
          : isSelected
            ? 'bg-[#45475a] ring-2 ring-[#89b4fa]'
            : 'bg-[#313244] hover:bg-[#3a3a4e]'
      }`}
    >
      <span className="text-[#89b4fa] shrink-0">{moduleIcons[id] ?? null}</span>
      <span className="truncate max-w-[100px]">{label}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="shrink-0 opacity-0 group-hover:opacity-100 hover:text-[#f38ba8] transition-opacity ml-0.5"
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
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#6c7086]">
          {ZONE_LABELS[zone]}
        </span>
        <span className="text-[10px] font-mono text-[#585b70]">
          {items.length} module{items.length !== 1 ? 's' : ''}
        </span>
      </div>

      <SortableContext items={items} strategy={horizontalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`flex items-center flex-wrap gap-2 min-h-[36px] p-2 rounded-lg border-2 border-dashed transition-colors ${
            isOver
              ? 'border-[#89b4fa] bg-[#89b4fa]/5'
              : 'border-[#313244]'
          }`}
        >
          {items.length === 0 && (
            <span className="text-[11px] text-[#585b70] italic">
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
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086] mb-3 shrink-0">
        Layout Builder
      </h2>
      <div className="flex flex-col gap-4 overflow-y-auto flex-1 pr-1">
        {zones.map((zone) => (
          <DropZone key={zone} zone={zone} />
        ))}
      </div>
    </div>
  );
}
