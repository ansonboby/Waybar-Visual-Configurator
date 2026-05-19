import { useWaybarStore } from '../store/useWaybarStore';
import {
  Volume2,
  Wifi,
  BatteryFull,
  Music,
  MoreHorizontal,
  Terminal,
} from 'lucide-react';

function renderModule(key: string): React.ReactNode {
  if (key === 'hyprland/workspaces') {
    return (
      <div className="flex items-center gap-[3px]">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-mono font-medium transition-colors"
            style={{
              backgroundColor: i === 1 ? 'rgba(137,180,250,0.25)' : 'transparent',
              color: i === 1 ? '#89b4fa' : '#585b70',
              border: '1px solid',
              borderColor: i === 1 ? '#89b4fa' : 'transparent',
            }}
          >
            {i}
          </span>
        ))}
      </div>
    );
  }

  if (key === 'custom/media') {
    return (
      <div className="flex items-center gap-1.5 text-xs font-mono">
        <Music size={12} />
        <span className="truncate max-w-[100px] opacity-80">No media</span>
      </div>
    );
  }

  if (key === 'clock') {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return (
      <span className="text-xs font-mono font-medium">
        {hh}:{mm}
      </span>
    );
  }

  if (key === 'pulseaudio') {
    return (
      <div className="flex items-center gap-1 text-xs font-mono">
        <Volume2 size={12} />
        <span>65%</span>
      </div>
    );
  }

  if (key === 'network') {
    return (
      <div className="flex items-center gap-1 text-xs font-mono">
        <Wifi size={12} />
        <span className="opacity-70">Wi-Fi</span>
      </div>
    );
  }

  if (key === 'battery') {
    return (
      <div className="flex items-center gap-1 text-xs font-mono">
        <BatteryFull size={12} />
        <span>87%</span>
      </div>
    );
  }

  if (key === 'tray') {
    return (
      <div className="flex items-center gap-1 text-xs font-mono">
        <MoreHorizontal size={12} />
      </div>
    );
  }

  if (key.startsWith('custom/')) {
    const label = key.split('/').pop()?.replace(/-/g, ' ') ?? key;
    return (
      <div className="flex items-center gap-1.5 text-xs font-mono">
        <Terminal size={12} className="opacity-70" />
        <span className="truncate max-w-[80px] opacity-80">{label}</span>
      </div>
    );
  }

  return (
    <span className="text-xs font-mono opacity-60">
      {key.split('/').pop()}
    </span>
  );
}

export default function PreviewBar() {
  const layout = useWaybarStore((s) => s.layout);
  const theme = useWaybarStore((s) => s.theme);

  const left = layout['modules-left'];
  const center = layout['modules-center'];
  const right = layout['modules-right'];

  const zone = (items: string[]) => (
    <div
      className="flex items-center gap-1"
      style={{ gap: `${layout.spacing * 2}px` }}
    >
      {items.map((key) => (
        <div key={key} style={{ padding: theme.modulePadding }}>
          {renderModule(key)}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="relative flex-shrink-0 flex items-start justify-center overflow-hidden"
      style={{ height: '20%' }}
    >
      {/* Fake desktop wallpaper */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a10] via-[#0f0f15] to-[#0d0d12]" />

      {/* Desktop content hint */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="text-center opacity-[0.04]">
          <div className="text-[64px] font-bold leading-none">󰻠</div>
          <div className="text-sm mt-2 font-mono">Workspace 1</div>
        </div>
      </div>

      {/* Waybar strip */}
      <div
        className="relative z-10 mt-2 flex items-center w-[90%] max-w-5xl"
        style={{
          height: `${layout.height}px`,
          backgroundColor: theme.backgroundColor,
          borderRadius: theme.borderRadius,
          margin: theme.margin,
          color: theme.textColor,
          padding: `0 ${layout.spacing * 2}px`,
        }}
      >
        {/* Left */}
        <div className="flex items-center flex-1 justify-start">
          {zone(left)}
        </div>

        {/* Center */}
        <div className="flex items-center flex-1 justify-center">
          {zone(center)}
        </div>

        {/* Right */}
        <div className="flex items-center flex-1 justify-end">
          {zone(right)}
        </div>
      </div>
    </div>
  );
}
