import { DndContext, type DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useWaybarStore, type Zone } from './store/useWaybarStore';
import PreviewBar from './components/PreviewBar';
import Palette from './components/Palette';
import Builder from './components/Builder';

function App() {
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
      let toIndex: number;

      if (!toZone && typeof over.id === 'string' && over.id.startsWith('zone-')) {
        toZone = over.id.replace('zone-', '') as Zone;
      }

      if (!toZone && overData?.source === 'builder') {
        toZone = overData.zone;
      }

      if (!toZone) return;

      const targetArr = useWaybarStore.getState().layout[toZone];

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
      <div className="h-screen w-screen flex flex-col dark">
        <PreviewBar />

        {/* Builder / Controls Area — 80% height */}
        <div className="flex-1 flex overflow-hidden border-t border-[#313244]">
          {/* Left Panel — Palette (25%) */}
          <div className="w-1/4 border-r border-[#313244] p-4 overflow-y-auto">
            <Palette />
          </div>

          {/* Center Panel — Layout Builder (50%) */}
          <div className="flex-1 p-4 overflow-y-auto">
            <Builder />
          </div>

          {/* Right Panel — Inspector (25%) */}
          <div className="w-1/4 border-l border-[#313244] p-4 overflow-y-auto">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[#6c7086] mb-4">
              Inspector
            </h2>
          </div>
        </div>
      </div>
    </DndContext>
  );
}

export default App;
