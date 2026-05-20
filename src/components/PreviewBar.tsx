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
    const theme = useWaybarStore.getState().theme;
    const batteryMod = useWaybarStore.getState().modules['battery'];
    const states = batteryMod?.states ?? {};
    return (
      <div
        className="flex items-center gap-1 text-xs font-mono rounded px-1"
        style={{
          backgroundColor: states.critical !== undefined ? `${theme.batteryCriticalColor}22` : 'transparent',
        }}
      >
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

function buildShadowStyle(theme: ReturnType<typeof useWaybarStore.getState>['theme']): string {
  if (theme.shadowSpread <= 0) return 'none';
  const spread = theme.shadowSpread;
  const color = theme.shadowColor;
  return `0 0 ${spread}px ${Math.max(0, spread - 4)}px ${color}66`;
}

function buildBarShadow(theme: ReturnType<typeof useWaybarStore.getState>['theme']): string {
  if (theme.barStyle === 'floating') {
    return '0 4px 16px rgba(0,0,0,0.4)';
  }
  return '0 8px 32px rgba(0,0,0,0.5)';
}

export default function PreviewBar() {
  const layout = useWaybarStore((s) => s.layout);
  const theme = useWaybarStore((s) => s.theme);

  const isFloating = theme.barStyle === 'floating';

  const borderRadiusStyle = `${theme.radiusTopLeft}px ${theme.radiusTopRight}px ${theme.radiusBottomRight}px ${theme.radiusBottomLeft}px`;
  const borderStyle = theme.borderWidth > 0
    ? `${theme.borderWidth}px solid ${theme.borderColor}`
    : undefined;
  const shadowStyle = buildShadowStyle(theme);
  const barShadow = buildBarShadow(theme);

  const combinedShadow = shadowStyle !== 'none'
    ? `${barShadow}, ${shadowStyle}`
    : barShadow;

  const zoneStyle = isFloating
    ? {
        backgroundColor: theme.backgroundColor,
        borderRadius: borderRadiusStyle,
        boxShadow: combinedShadow,
        border: borderStyle,
        padding: `0 ${Math.max(6, layout.spacing * 2)}px`,
        minHeight: `${layout.height}px`,
        display: 'flex' as const,
        alignItems: 'center' as const,
      }
    : {};

  const zone = (items: string[]) => (
    <div className="flex items-center" style={{ gap: `${layout.spacing * 2}px` }}>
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
      {/* Fake desktop wallpaper with dot-grid texture */}
      <div className="absolute inset-0" style={{ backgroundColor: '#0a0b10', backgroundImage: 'radial-gradient(rgba(122,162,247,0.07) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

      {/* Fake desktop window shapes */}
      <div className="absolute bottom-6 left-[10%] w-[40%] h-[45%] rounded-xl pointer-events-none" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }} />
      <div className="absolute bottom-6 right-[8%] w-[30%] h-[35%] rounded-xl pointer-events-none" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }} />
      <div className="absolute top-[15%] right-[12%] w-[22%] h-[28%] rounded-xl pointer-events-none" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }} />

      {/* Desktop content hint */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="text-center opacity-[0.04]">
          <div className="text-[64px] font-bold leading-none">󰻠</div>
          <div className="text-sm mt-2 font-mono">Workspace 1</div>
        </div>
      </div>

      {isFloating ? (
        /* Floating islands: each zone is its own pill */
        <div
          className="relative z-10 mt-2 flex items-center justify-center w-[90%] max-w-5xl"
          style={{
            gap: `${layout.spacing * 3}px`,
            margin: theme.margin,
            color: theme.textColor,
          }}
        >
          <div style={zoneStyle} className="flex-1 justify-start">
            {zone(layout['modules-left'])}
          </div>
          <div style={zoneStyle} className="flex-1 justify-center">
            {zone(layout['modules-center'])}
          </div>
          <div style={zoneStyle} className="flex-1 justify-end">
            {zone(layout['modules-right'])}
          </div>
        </div>
      ) : (
        /* Solid bar: single strip */
        <div
          className="relative z-10 mt-2 flex items-center w-[90%] max-w-5xl"
          style={{
            height: `${layout.height}px`,
            backgroundColor: theme.backgroundColor,
            borderRadius: borderRadiusStyle,
            boxShadow: combinedShadow,
            border: borderStyle,
            margin: theme.margin,
            color: theme.textColor,
            padding: `0 ${layout.spacing * 2}px`,
          }}
        >
          <div className="flex items-center flex-1 justify-start">
            {zone(layout['modules-left'])}
          </div>
          <div className="flex items-center flex-1 justify-center">
            {zone(layout['modules-center'])}
          </div>
          <div className="flex items-center flex-1 justify-end">
            {zone(layout['modules-right'])}
          </div>
        </div>
      )}
    </div>
  );
}
