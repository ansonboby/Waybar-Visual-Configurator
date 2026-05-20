import { useRef } from 'react';
import { useWaybarStore, type BarStyle } from '../store/useWaybarStore';
import { ArrowLeft, Terminal, BatteryWarning, LayoutGrid, Radius, PaintBucket, Sparkles } from 'lucide-react';

function ColorInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="relative shrink-0">
      <input
        ref={inputRef}
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div className="w-[22px] h-[22px] rounded-md border border-[rgba(255,255,255,0.15)] cursor-pointer" style={{ backgroundColor: value }} onClick={() => inputRef.current?.click()} />
    </div>
  );
}

function TextInput({ value, onChange, placeholder, className, type = 'text' }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className={`bg-[#1a1b26] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-[13px] font-mono text-zinc-200 outline-none focus:ring-2 focus:ring-[rgba(122,162,247,0.4)] focus:border-[rgba(122,162,247,0.4)] transition-all duration-150 placeholder:text-zinc-600 ${className ?? ''}`} />
  );
}

function NumberInput({ value, onChange, placeholder, className }: { value: number; onChange: (v: number) => void; placeholder?: string; className?: string }) {
  return (
    <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} placeholder={placeholder}
      className={`bg-[#1a1b26] border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2 text-[13px] font-mono text-zinc-200 outline-none focus:ring-2 focus:ring-[rgba(122,162,247,0.4)] focus:border-[rgba(122,162,247,0.4)] transition-all duration-150 placeholder:text-zinc-600 w-full ${className ?? ''}`} />
  );
}

function RangeInput({ value, onChange, min = 0, max = 100, step = 1 }: { value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number }) {
  return (
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-[rgba(255,255,255,0.08)] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#7aa2f7] [&::-webkit-slider-thumb]:shadow-md" />
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center justify-between gap-2 cursor-pointer">
      <span className="text-xs font-medium text-zinc-400">{label}</span>
      <button role="switch" aria-checked={value} onClick={() => onChange(!value)}
        className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/20 ${value ? 'bg-zinc-500' : 'bg-white/[0.08]'}`}>
        <span className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transform ring-0 transition duration-200 ${value ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
    </label>
  );
}

function SegmentedControl<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex bg-[#0d0e14] border border-[rgba(255,255,255,0.08)] rounded-full p-[3px]">
      {options.map((opt) => (
        <button key={opt.value} onClick={() => onChange(opt.value)}
          className={`text-xs font-medium rounded-full transition-all duration-200 ${
            value === opt.value
              ? 'bg-[#1e2030] text-[#c0caf5] px-4 py-1'
              : 'text-zinc-500 hover:text-zinc-300 px-4 py-1'
          }`}>
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function GlobalThemeForm() {
  const theme = useWaybarStore((s) => s.theme);
  const updateThemeProperty = useWaybarStore((s) => s.updateThemeProperty);

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">Global Theme</h2>
      <p className="text-[11px] text-zinc-600 leading-relaxed">Change the base style of the Waybar. Values update the live preview in real time.</p>

      <div className="border border-white/[0.06] rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">
          <LayoutGrid size={14} className="w-4 h-4" />
          Bar Architecture
        </div>
        <SegmentedControl
          options={[
            { value: 'solid' as BarStyle, label: 'Solid' },
            { value: 'floating' as BarStyle, label: 'Floating' },
          ]}
          value={theme.barStyle}
          onChange={(v) => updateThemeProperty('barStyle', v)}
        />
        <p className="text-[10px] text-zinc-600 leading-relaxed">
          {theme.barStyle === 'floating'
            ? 'Each module group floats independently with its own background and shadow.'
            : 'Single continuous bar across the full width.'}
        </p>
      </div>

      <div className="border border-white/[0.06] rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">
          <PaintBucket size={14} className="w-4 h-4" />
          Core Colors
        </div>
        {(['backgroundColor', 'textColor', 'accentColor'] as const).map((key) => (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-zinc-400 capitalize">{key.replace('Color', '')}</span>
            <div className="flex items-center gap-2">
              <ColorInput value={theme[key]} onChange={(v) => updateThemeProperty(key, v)} />
              <TextInput value={theme[key]} onChange={(v) => updateThemeProperty(key, v)} />
            </div>
          </label>
        ))}
      </div>

      <div className="border border-white/[0.06] rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">
          <Radius size={14} className="w-4 h-4" />
          Advanced Geometry
        </div>
        <div className="grid grid-cols-2 gap-2">
          {([
            { key: 'radiusTopLeft', label: 'TL' },
            { key: 'radiusTopRight', label: 'TR' },
            { key: 'radiusBottomRight', label: 'BR' },
            { key: 'radiusBottomLeft', label: 'BL' },
          ] as const).map(({ key, label }) => (
            <label key={key} className="flex flex-col gap-0.5">
              <span className="text-[10px] font-mono text-zinc-600">{label}</span>
              <NumberInput
                value={theme[key]}
                onChange={(v) => updateThemeProperty(key, v)}
                placeholder="0"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="border border-white/[0.06] rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">
          <Sparkles size={14} className="w-4 h-4" />
          Glow & Borders
        </div>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-zinc-400">Shadow Color</span>
          <div className="flex items-center gap-2">
            <ColorInput value={theme.shadowColor} onChange={(v) => updateThemeProperty('shadowColor', v)} />
            <TextInput value={theme.shadowColor} onChange={(v) => updateThemeProperty('shadowColor', v)} />
          </div>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-zinc-400">Shadow Spread (px)</span>
          <div className="flex items-center gap-2">
            <RangeInput value={theme.shadowSpread} onChange={(v) => updateThemeProperty('shadowSpread', v)} min={0} max={32} />
            <span className="text-[11px] font-mono text-zinc-500 w-6 text-right">{theme.shadowSpread}</span>
          </div>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-zinc-400">Border Width (px)</span>
          <div className="flex items-center gap-2">
            <RangeInput value={theme.borderWidth} onChange={(v) => updateThemeProperty('borderWidth', v)} min={0} max={8} />
            <span className="text-[11px] font-mono text-zinc-500 w-6 text-right">{theme.borderWidth}</span>
          </div>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-zinc-400">Border Color</span>
          <div className="flex items-center gap-2">
            <ColorInput value={theme.borderColor} onChange={(v) => updateThemeProperty('borderColor', v)} />
            <TextInput value={theme.borderColor} onChange={(v) => updateThemeProperty('borderColor', v)} />
          </div>
        </label>
      </div>

      <div className="border border-white/[0.06] rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">Spacing</div>
        {(['modulePadding', 'margin'] as const).map((key) => (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-zinc-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
            <TextInput value={theme[key]} onChange={(v) => updateThemeProperty(key, v)} />
          </label>
        ))}
      </div>
    </div>
  );
}

const MODULE_LABELS: Record<string, string> = {
  clock: 'Clock',
  pulseaudio: 'PulseAudio',
  network: 'Network',
  battery: 'Battery',
  'hyprland/workspaces': 'Workspaces',
  'custom/media': 'Media',
  tray: 'System Tray',
  'custom/notification': 'Notifications',
};

function CustomModuleForm({ moduleId }: { moduleId: string }) {
  const moduleConfig = useWaybarStore((s) => s.modules[moduleId]);
  const updateModuleProperty = useWaybarStore((s) => s.updateModuleProperty);
  const setSelectedModule = useWaybarStore((s) => s.setSelectedModule);
  const label = moduleId.split('/').pop()?.replace(/-/g, ' ') ?? moduleId;
  if (!moduleConfig) return null;

  return (
    <div className="flex flex-col gap-4">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <div className="flex items-center gap-2"><Terminal size={14} className="text-zinc-400" /><h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">{label}</h2></div>
      <p className="text-[11px] text-zinc-600 leading-relaxed">Configure this custom script module.</p>
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-zinc-400">Command (exec)</span><TextInput value={moduleConfig.exec ?? ''} onChange={(v) => updateModuleProperty(moduleId, 'exec', v)} placeholder="~/.config/waybar/scripts/weather.sh" /></label>
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-zinc-400">Interval (ms)</span><NumberInput value={moduleConfig.interval ?? 60000} onChange={(v) => updateModuleProperty(moduleId, 'interval', v)} placeholder="60000" /></label>
      <Toggle label="JSON Return Type" value={(moduleConfig['return-type'] ?? 'json') === 'json'} onChange={(v) => updateModuleProperty(moduleId, 'return-type', v ? 'json' : 'text')} />
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-zinc-400">Format</span><TextInput value={moduleConfig.format ?? '{}'} onChange={(v) => updateModuleProperty(moduleId, 'format', v)} placeholder="{}" /></label>
    </div>
  );
}

function BatteryModuleForm({ moduleId }: { moduleId: string }) {
  const moduleConfig = useWaybarStore((s) => s.modules[moduleId]);
  const theme = useWaybarStore((s) => s.theme);
  const updateModuleProperty = useWaybarStore((s) => s.updateModuleProperty);
  const updateThemeProperty = useWaybarStore((s) => s.updateThemeProperty);
  const setSelectedModule = useWaybarStore((s) => s.setSelectedModule);
  if (!moduleConfig) return null;
  const states = moduleConfig.states ?? {};

  return (
    <div className="flex flex-col gap-4">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <div className="flex items-center gap-2"><BatteryWarning size={14} className="text-zinc-400" /><h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">Battery</h2></div>
      <p className="text-[11px] text-zinc-600 leading-relaxed">Configure battery display and state thresholds.</p>
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-zinc-400">Format</span><TextInput value={moduleConfig.format ?? '{capacity}%'} onChange={(v) => updateModuleProperty(moduleId, 'format', v)} /></label>
      <div className="border-t border-white/[0.06] pt-4 mt-1">
        <h3 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89] mb-3 flex items-center gap-1.5"><BatteryWarning size={12} /> States & Thresholds</h3>
        <label className="flex flex-col gap-1.5 mb-2.5"><span className="text-xs font-medium text-zinc-400">Warning %</span><NumberInput value={states.warning ?? 30} onChange={(v) => updateModuleProperty(moduleId, 'states', { ...states, warning: v })} placeholder="30" /></label>
        <label className="flex flex-col gap-1.5 mb-2.5"><span className="text-xs font-medium text-zinc-400">Warning Color</span><div className="flex items-center gap-2"><ColorInput value={theme.batteryWarningColor ?? '#f9e2af'} onChange={(v) => updateThemeProperty('batteryWarningColor', v)} /><TextInput value={theme.batteryWarningColor ?? '#f9e2af'} onChange={(v) => updateThemeProperty('batteryWarningColor', v)} /></div></label>
        <label className="flex flex-col gap-1.5 mb-2.5"><span className="text-xs font-medium text-zinc-400">Critical %</span><NumberInput value={states.critical ?? 15} onChange={(v) => updateModuleProperty(moduleId, 'states', { ...states, critical: v })} placeholder="15" /></label>
        <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-zinc-400">Critical Color</span><div className="flex items-center gap-2"><ColorInput value={theme.batteryCriticalColor ?? '#f38ba8'} onChange={(v) => updateThemeProperty('batteryCriticalColor', v)} /><TextInput value={theme.batteryCriticalColor ?? '#f38ba8'} onChange={(v) => updateThemeProperty('batteryCriticalColor', v)} /></div></label>
      </div>
    </div>
  );
}

function ModuleSettingsForm({ moduleId }: { moduleId: string }) {
  const moduleConfig = useWaybarStore((s) => s.modules[moduleId]);
  const updateModuleProperty = useWaybarStore((s) => s.updateModuleProperty);
  const setSelectedModule = useWaybarStore((s) => s.setSelectedModule);
  const allModules = useWaybarStore((s) => s.modules);

  if (moduleId.startsWith('custom/') && !MODULE_LABELS[moduleId]) return <CustomModuleForm moduleId={moduleId} />;
  if (moduleId === 'battery') return <BatteryModuleForm moduleId={moduleId} />;

  const label = MODULE_LABELS[moduleId] ?? moduleId.split('/').pop()?.replace(/-/g, ' ') ?? moduleId;
  if (!moduleConfig) return (
    <div className="flex flex-col gap-4">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <p className="text-xs text-zinc-600">No configuration available for this module.</p>
    </div>
  );

  const configFields = Object.keys(allModules[moduleId] ?? moduleConfig);
  return (
    <div className="flex flex-col gap-4">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">{label}</h2>
      <p className="text-[11px] text-zinc-600 leading-relaxed">Configure settings for this module.</p>
      {configFields.map((key) => {
        if (key === 'states') return null;
        const value = moduleConfig[key];
        const displayValue = Array.isArray(value) ? value.join(', ') : String(value ?? '');
        return (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-400">{key}</span>
            <TextInput value={displayValue} onChange={(raw) => { const parsed = key === 'format-icons' ? raw.split(',').map((s) => s.trim()).filter(Boolean) : raw; updateModuleProperty(moduleId, key, parsed); }} />
          </label>
        );
      })}
    </div>
  );
}

export default function Inspector() {
  const selectedModule = useWaybarStore((s) => s.selectedModule);
  return <div className="h-full flex flex-col gap-4">{selectedModule ? <ModuleSettingsForm moduleId={selectedModule} /> : <GlobalThemeForm />}</div>;
}
