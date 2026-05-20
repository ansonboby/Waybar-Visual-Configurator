import { useState } from 'react';
import { DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useWaybarStore, type Zone } from './store/useWaybarStore';
import PreviewBar from './components/PreviewBar';
import Palette from './components/Palette';
import Builder from './components/Builder';
import Inspector from './components/Inspector';
import ExportModal from './components/ExportModal';
import { Download } from 'lucide-react';

function App() {
  const [showExport, setShowExport] = useState(false);
  const addModule = useWaybarStore((s) => s.addModule);
  const moveModule = useWaybarStore((s) => s.moveModule);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current as { source: string; module: string; zone?: Zone } | null;
    const overData = over.data.current as { source?: string; zone?: Zone; module?: string } | null;

    if (!activeData) return;

    if (activeData.source === 'palette') {
      const module = activeData.module;

      let targetZone: Zone | undefined = overData?.zone;

      if (!targetZone && typeof over.id === 'string' && over.id.startsWith('zone-')) {
        targetZone = over.id.replace('zone-', '') as Zone;
      }

      if (!targetZone && overData?.source === 'builder') {
        targetZone = overData.zone;
      }

      if (targetZone) {
        addModule(module, targetZone);
      }
    } else if (activeData.source === 'builder') {
      const module = activeData.module;
      const fromZone = activeData.zone!;

      let toZone: Zone | undefined = overData?.zone;

      if (!toZone && typeof over.id === 'string' && over.id.startsWith('zone-')) {
        toZone = over.id.replace('zone-', '') as Zone;
      }

      if (!toZone && overData?.source === 'builder') {
        toZone = overData.zone;
      }

      if (!toZone) return;

      const targetArr = useWaybarStore.getState().layout[toZone];
      let toIndex: number;

      if (overData?.source === 'builder' && overData.module) {
        toIndex = targetArr.indexOf(overData.module);
        if (toIndex === -1) toIndex = targetArr.length;
      } else {
        toIndex = targetArr.length;
      }

      moveModule(module, fromZone, toZone, toIndex);
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="h-screen w-screen flex flex-col dark bg-zinc-950 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full">
          <PreviewBar />

          <div className="flex-1 flex overflow-hidden border-t border-white/[0.05]">
            <div className="w-1/4 border-r border-white/[0.05] p-6 overflow-y-auto">
              <div className="h-full bg-white/[0.02] border border-white/[0.05] rounded-2xl backdrop-blur-md p-6">
                <Palette />
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
              <div className="h-full bg-white/[0.02] border border-white/[0.05] rounded-2xl backdrop-blur-md p-6">
                <Builder />
              </div>
            </div>

            <div className="w-1/4 border-l border-white/[0.05] p-6 overflow-y-auto flex flex-col">
              <div className="flex-1 bg-white/[0.02] border border-white/[0.05] rounded-2xl backdrop-blur-md p-6 flex flex-col">
                <Inspector />
                <button
                  onClick={() => setShowExport(true)}
                  className="mt-auto flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-zinc-100 to-zinc-300 hover:from-zinc-200 hover:to-zinc-400 text-zinc-900 shadow-lg shadow-white/10 hover:shadow-white/20 transition-all duration-200 shrink-0"
                >
                  <Download size={14} />
                  Export Config
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showExport && <ExportModal onClose={() => setShowExport(false)} />}
    </DndContext>
  );
}

export default App;
