import { useWaybarStore, type BarStyle } from '../store/useWaybarStore';
import { ArrowLeft, Terminal, BatteryWarning, LayoutGrid, Radius, PaintBucket } from 'lucide-react';

function ColorInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div className="w-8 h-8 rounded-md border border-white/[0.08] cursor-pointer shadow-sm" style={{ backgroundColor: value }} />
    </div>
  );
}

function TextInput({ value, onChange, placeholder, className, type = 'text' }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string; type?: string }) {
  return (
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
      className={`bg-[#16161e] border border-white/[0.08] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#cdd6f4] outline-none focus:ring-2 focus:ring-[#89b4fa]/50 focus:border-[#89b4fa]/60 transition-all duration-150 placeholder:text-white/20 ${className ?? ''}`} />
  );
}

function NumberInput({ value, onChange, placeholder, className }: { value: number; onChange: (v: number) => void; placeholder?: string; className?: string }) {
  return (
    <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} placeholder={placeholder}
      className={`bg-[#16161e] border border-white/[0.08] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#cdd6f4] outline-none focus:ring-2 focus:ring-[#89b4fa]/50 focus:border-[#89b4fa]/60 transition-all duration-150 placeholder:text-white/20 w-full ${className ?? ''}`} />
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center justify-between gap-2 cursor-pointer">
      <span className="text-xs font-medium text-[#a6adc8]">{label}</span>
      <button role="switch" aria-checked={value} onClick={() => onChange(!value)}
        className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#89b4fa]/50 ${value ? 'bg-[#89b4fa]' : 'bg-white/[0.1]'}`}>
        <span className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transform ring-0 transition duration-200 ${value ? 'translate-x-4' : 'translate-x-0'}`} />
      </button>
    </label>
  );
}

function SegmentedControl<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex rounded-lg bg-[#16161e] border border-white/[0.08] p-0.5">
      {options.map((opt) => (
        <button key={opt.value} onClick={() => onChange(opt.value)}
          className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 ${value === opt.value ? 'bg-[#89b4fa] text-[#0f0f15] shadow-sm' : 'text-[#a6adc8] hover:text-[#cdd6f4]'}`}>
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
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086]">Global Theme</h2>
      <p className="text-[11px] text-[#585b70] leading-relaxed">Change the base style of the Waybar. Values update the live preview in real time.</p>

      {/* Bar Architecture */}
      <div className="border border-white/[0.06] rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a6adc8]">
          <LayoutGrid size={12} />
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
        <p className="text-[10px] text-[#585b70] leading-relaxed">
          {theme.barStyle === 'floating'
            ? 'Each module group floats independently with its own background and shadow.'
            : 'Single continuous bar across the full width.'}
        </p>
      </div>

      {/* Core Colors */}
      <div className="border border-white/[0.06] rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a6adc8]">
          <PaintBucket size={12} />
          Core Colors
        </div>
        {(['backgroundColor', 'textColor', 'accentColor'] as const).map((key) => (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#a6adc8] capitalize">{key.replace('Color', '')}</span>
            <div className="flex items-center gap-2">
              <ColorInput value={theme[key]} onChange={(v) => updateThemeProperty(key, v)} />
              <TextInput value={theme[key]} onChange={(v) => updateThemeProperty(key, v)} />
            </div>
          </label>
        ))}
      </div>

      {/* Advanced Geometry */}
      <div className="border border-white/[0.06] rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a6adc8]">
          <Radius size={12} />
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
              <span className="text-[10px] font-mono text-[#585b70]">{label}</span>
              <NumberInput
                value={theme[key]}
                onChange={(v) => updateThemeProperty(key, v)}
                placeholder="0"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Glow & Borders */}
      <div className="border border-white/[0.06] rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a6adc8]">
          Glow & Borders
        </div>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#a6adc8]">Shadow Color</span>
          <div className="flex items-center gap-2">
            <ColorInput value={theme.shadowColor} onChange={(v) => updateThemeProperty('shadowColor', v)} />
            <TextInput value={theme.shadowColor} onChange={(v) => updateThemeProperty('shadowColor', v)} />
          </div>
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#a6adc8]">Shadow Spread (px)</span>
          <NumberInput value={theme.shadowSpread} onChange={(v) => updateThemeProperty('shadowSpread', v)} placeholder="8" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#a6adc8]">Border Width (px)</span>
          <NumberInput value={theme.borderWidth} onChange={(v) => updateThemeProperty('borderWidth', v)} placeholder="0" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-[11px] font-medium text-[#a6adc8]">Border Color</span>
          <div className="flex items-center gap-2">
            <ColorInput value={theme.borderColor} onChange={(v) => updateThemeProperty('borderColor', v)} />
            <TextInput value={theme.borderColor} onChange={(v) => updateThemeProperty('borderColor', v)} />
          </div>
        </label>
      </div>

      {/* Spacing */}
      <div className="border border-white/[0.06] rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a6adc8]">Spacing</div>
        {(['modulePadding', 'margin'] as const).map((key) => (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#a6adc8] capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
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
    <div className="flex flex-col gap-3">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-[#89b4fa] hover:underline self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <div className="flex items-center gap-2"><Terminal size={14} className="text-[#89b4fa]" /><h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086]">{label}</h2></div>
      <p className="text-[11px] text-[#585b70] leading-relaxed">Configure this custom script module.</p>
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-[#a6adc8]">Command (exec)</span><TextInput value={moduleConfig.exec ?? ''} onChange={(v) => updateModuleProperty(moduleId, 'exec', v)} placeholder="~/.config/waybar/scripts/weather.sh" /></label>
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-[#a6adc8]">Interval (ms)</span><NumberInput value={moduleConfig.interval ?? 60000} onChange={(v) => updateModuleProperty(moduleId, 'interval', v)} placeholder="60000" /></label>
      <Toggle label="JSON Return Type" value={(moduleConfig['return-type'] ?? 'json') === 'json'} onChange={(v) => updateModuleProperty(moduleId, 'return-type', v ? 'json' : 'text')} />
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-[#a6adc8]">Format</span><TextInput value={moduleConfig.format ?? '{}'} onChange={(v) => updateModuleProperty(moduleId, 'format', v)} placeholder="{}" /></label>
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
    <div className="flex flex-col gap-3">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-[#89b4fa] hover:underline self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <div className="flex items-center gap-2"><BatteryWarning size={14} className="text-[#89b4fa]" /><h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086]">Battery</h2></div>
      <p className="text-[11px] text-[#585b70] leading-relaxed">Configure battery display and state thresholds.</p>
      <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-[#a6adc8]">Format</span><TextInput value={moduleConfig.format ?? '{capacity}%'} onChange={(v) => updateModuleProperty(moduleId, 'format', v)} /></label>
      <div className="border-t border-white/[0.06] pt-3 mt-1">
        <h3 className="text-xs font-semibold text-[#a6adc8] mb-2 flex items-center gap-1.5"><BatteryWarning size={12} /> States & Thresholds</h3>
        <label className="flex flex-col gap-1.5 mb-2.5"><span className="text-xs font-medium text-[#a6adc8]">Warning %</span><NumberInput value={states.warning ?? 30} onChange={(v) => updateModuleProperty(moduleId, 'states', { ...states, warning: v })} placeholder="30" /></label>
        <label className="flex flex-col gap-1.5 mb-2.5"><span className="text-xs font-medium text-[#a6adc8]">Warning Color</span><div className="flex items-center gap-2"><ColorInput value={theme.batteryWarningColor ?? '#f9e2af'} onChange={(v) => updateThemeProperty('batteryWarningColor', v)} /><TextInput value={theme.batteryWarningColor ?? '#f9e2af'} onChange={(v) => updateThemeProperty('batteryWarningColor', v)} /></div></label>
        <label className="flex flex-col gap-1.5 mb-2.5"><span className="text-xs font-medium text-[#a6adc8]">Critical %</span><NumberInput value={states.critical ?? 15} onChange={(v) => updateModuleProperty(moduleId, 'states', { ...states, critical: v })} placeholder="15" /></label>
        <label className="flex flex-col gap-1.5"><span className="text-xs font-medium text-[#a6adc8]">Critical Color</span><div className="flex items-center gap-2"><ColorInput value={theme.batteryCriticalColor ?? '#f38ba8'} onChange={(v) => updateThemeProperty('batteryCriticalColor', v)} /><TextInput value={theme.batteryCriticalColor ?? '#f38ba8'} onChange={(v) => updateThemeProperty('batteryCriticalColor', v)} /></div></label>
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
    <div className="flex flex-col gap-3">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-[#89b4fa] hover:underline self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <p className="text-xs text-[#585b70]">No configuration available for this module.</p>
    </div>
  );

  const configFields = Object.keys(allModules[moduleId] ?? moduleConfig);
  return (
    <div className="flex flex-col gap-3">
      <button onClick={() => setSelectedModule(null)} className="flex items-center gap-1.5 text-xs text-[#89b4fa] hover:underline self-start"><ArrowLeft size={12} /> Back to Global Theme</button>
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086]">{label}</h2>
      <p className="text-[11px] text-[#585b70] leading-relaxed">Configure settings for this module.</p>
      {configFields.map((key) => {
        if (key === 'states') return null;
        const value = moduleConfig[key];
        const displayValue = Array.isArray(value) ? value.join(', ') : String(value ?? '');
        return (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#a6adc8]">{key}</span>
            <TextInput value={displayValue} onChange={(raw) => { const parsed = key === 'format-icons' ? raw.split(',').map((s) => s.trim()).filter(Boolean) : raw; updateModuleProperty(moduleId, key, parsed); }} />
          </label>
        );
      })}
    </div>
  );
}

export default function Inspector() {
  const selectedModule = useWaybarStore((s) => s.selectedModule);
  return <div className="h-full flex flex-col">{selectedModule ? <ModuleSettingsForm moduleId={selectedModule} /> : <GlobalThemeForm />}</div>;
}
