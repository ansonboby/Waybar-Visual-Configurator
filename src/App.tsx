import { useWaybarStore } from './store/useWaybarStore';

function App() {
  const layout = useWaybarStore((s) => s.layout);
  const theme = useWaybarStore((s) => s.theme);

  return (
    <div className="h-screen w-screen flex flex-col dark">
      {/* Preview Area — 20% height */}
      <div
        className="relative flex-shrink-0 flex items-start justify-center"
        style={{ height: '20%' }}
      >
        {/* Fake desktop wallpaper */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#11111b] via-[#1e1e2e] to-[#181825]" />

        {/* The Waybar preview strip */}
        <div
          className="relative z-10 mt-2 flex items-center px-4 w-[90%] max-w-5xl"
          style={{
            height: `${layout.height}px`,
            backgroundColor: theme.backgroundColor,
            borderRadius: theme.borderRadius,
            padding: theme.modulePadding,
            margin: theme.margin,
            color: theme.textColor,
          }}
        >
          <span className="text-xs font-mono opacity-60">Waybar Preview</span>
        </div>
      </div>

      {/* Builder / Controls Area — 80% height */}
      <div className="flex-1 flex overflow-hidden border-t border-[#313244]">
        {/* Left Panel — Palette (25%) */}
        <div className="w-1/4 border-r border-[#313244] p-4 overflow-y-auto">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086] mb-4">
            Available Modules
          </h2>
        </div>

        {/* Center Panel — Layout Builder (50%) */}
        <div className="flex-1 p-4 overflow-y-auto">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086] mb-4">
            Layout Builder
          </h2>
        </div>

        {/* Right Panel — Inspector (25%) */}
        <div className="w-1/4 border-l border-[#313244] p-4 overflow-y-auto">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086] mb-4">
            Inspector
          </h2>
        </div>
      </div>
    </div>
  );
}

export default App;
