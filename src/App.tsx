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
      <div className="h-screen w-screen flex flex-col dark bg-[#0d0e14] relative">
        <div className="relative z-10 flex flex-col h-full">
          <PreviewBar />

          <div className="flex-1 flex gap-3 overflow-hidden p-6 pt-0">
            <div className="w-1/4 overflow-y-auto bg-[#13141c] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6">
              <Palette />
            </div>

            <div className="flex-1 overflow-y-auto bg-[#13141c] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6">
              <Builder />
            </div>

            <div className="w-1/4 overflow-y-auto flex flex-col bg-[#13141c] border border-[rgba(255,255,255,0.06)] rounded-2xl p-6">
              <Inspector />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowExport(true)}
        className="fixed top-4 right-4 z-50 flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-mono text-[13px] tracking-[0.05em] font-semibold text-white"
        style={{
          background: 'linear-gradient(135deg, #7aa2f7, #bb9af7)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.filter = 'brightness(1.1)';
          e.currentTarget.style.boxShadow = '0 0 20px rgba(122,162,247,0.25)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.filter = 'none';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <Download size={14} />
        Export Config
      </button>

      {showExport && <ExportModal onClose={() => setShowExport(false)} />}
    </DndContext>
  );
}

export default App;
