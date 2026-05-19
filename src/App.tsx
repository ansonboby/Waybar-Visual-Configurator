import PreviewBar from './components/PreviewBar';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col dark">
      <PreviewBar />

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
