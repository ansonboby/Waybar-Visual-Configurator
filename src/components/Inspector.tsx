import { useWaybarStore, type Theme } from '../store/useWaybarStore';
import { ArrowLeft } from 'lucide-react';

type ThemeKey = keyof Theme;

const THEME_FIELDS: { key: ThemeKey; label: string; type: 'color' | 'text' }[] = [
  { key: 'backgroundColor', label: 'Background', type: 'color' },
  { key: 'textColor', label: 'Text', type: 'color' },
  { key: 'accentColor', label: 'Accent', type: 'color' },
  { key: 'borderRadius', label: 'Border Radius', type: 'text' },
  { key: 'modulePadding', label: 'Module Padding', type: 'text' },
  { key: 'margin', label: 'Margin', type: 'text' },
];

function GlobalThemeForm() {
  const theme = useWaybarStore((s) => s.theme);
  const updateThemeProperty = useWaybarStore((s) => s.updateThemeProperty);

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086]">
        Global Theme
      </h2>
      <p className="text-[11px] text-[#585b70] leading-relaxed">
        Change the base style of the Waybar. Values update the live preview in
        real time.
      </p>

      {THEME_FIELDS.map(({ key, label, type }) => (
        <label key={key} className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#a6adc8]">{label}</span>
          <div className="flex items-center gap-2">
            {type === 'color' && (
              <div className="relative">
                <input
                  type="color"
                  value={theme[key]}
                  onChange={(e) => updateThemeProperty(key, e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div
                  className="w-8 h-8 rounded-md border border-white/[0.08] cursor-pointer shadow-sm"
                  style={{ backgroundColor: theme[key] }}
                />
              </div>
            )}
            <input
              type="text"
              value={theme[key]}
              onChange={(e) => updateThemeProperty(key, e.target.value)}
              className="flex-1 bg-[#16161e] border border-white/[0.08] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#cdd6f4] outline-none focus:ring-2 focus:ring-[#89b4fa]/50 focus:border-[#89b4fa]/60 transition-all duration-150 placeholder:text-white/20"
            />
          </div>
        </label>
      ))}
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
};

function ModuleSettingsForm({ moduleId }: { moduleId: string }) {
  const moduleConfig = useWaybarStore((s) => s.modules[moduleId]);
  const updateModuleProperty = useWaybarStore((s) => s.updateModuleProperty);
  const setSelectedModule = useWaybarStore((s) => s.setSelectedModule);
  const allModules = useWaybarStore((s) => s.modules);

  const label = MODULE_LABELS[moduleId] ?? moduleId.split('/').pop()?.replace(/-/g, ' ') ?? moduleId;

  if (!moduleConfig) {
    return (
      <div className="flex flex-col gap-3">
        <button
          onClick={() => setSelectedModule(null)}
          className="flex items-center gap-1.5 text-xs text-[#89b4fa] hover:underline self-start"
        >
          <ArrowLeft size={12} />
          Back to Global Theme
        </button>
        <p className="text-xs text-[#585b70]">No configuration available for this module.</p>
      </div>
    );
  }

  const configFields = Object.keys(allModules[moduleId] ?? moduleConfig);

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={() => setSelectedModule(null)}
        className="flex items-center gap-1.5 text-xs text-[#89b4fa] hover:underline self-start"
      >
        <ArrowLeft size={12} />
        Back to Global Theme
      </button>

      <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086]">
        {label}
      </h2>
      <p className="text-[11px] text-[#585b70] leading-relaxed">
        Configure settings for this module.
      </p>

      {configFields.map((key) => {
        const value = moduleConfig[key];
        const displayValue = Array.isArray(value) ? value.join(', ') : String(value ?? '');

        return (
          <label key={key} className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#a6adc8]">{key}</span>
            <input
              type="text"
              value={displayValue}
              onChange={(e) => {
                const raw = e.target.value;
                const parsed = key === 'format-icons'
                  ? raw.split(',').map((s) => s.trim()).filter(Boolean)
                  : raw;
                updateModuleProperty(moduleId, key, parsed);
              }}
              className="bg-[#16161e] border border-white/[0.08] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#cdd6f4] outline-none focus:ring-2 focus:ring-[#89b4fa]/50 focus:border-[#89b4fa]/60 transition-all duration-150"
            />
          </label>
        );
      })}
    </div>
  );
}

export default function Inspector() {
  const selectedModule = useWaybarStore((s) => s.selectedModule);

  return (
    <div className="h-full flex flex-col">
      {selectedModule ? (
        <ModuleSettingsForm moduleId={selectedModule} />
      ) : (
        <GlobalThemeForm />
      )}
    </div>
  );
}
