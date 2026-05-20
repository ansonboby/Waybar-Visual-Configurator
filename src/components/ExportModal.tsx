import { useState } from 'react';
import { useWaybarStore } from '../store/useWaybarStore';
import { generateJSON, generateCSS } from '../utils/generators';
import { Copy, Check, X, FileJson, FileText } from 'lucide-react';

type Tab = 'config' | 'css';

export default function ExportModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<Tab>('config');
  const [copied, setCopied] = useState<'json' | 'css' | null>(null);

  const layout = useWaybarStore((s) => s.layout);
  const modules = useWaybarStore((s) => s.modules);
  const theme = useWaybarStore((s) => s.theme);

  const state = { layout, modules, theme };
  const jsonText = generateJSON(state);
  const cssText = generateCSS(state);

  const activeText = tab === 'config' ? jsonText : cssText;

  const handleCopy = async () => {
    const label: 'json' | 'css' = tab === 'config' ? 'json' : 'css';
    await navigator.clipboard.writeText(activeText);
    setCopied(label);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-zinc-900/95 backdrop-blur-xl border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 w-[680px] max-w-[95vw] max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06] shrink-0">
          <h2 className="text-[10px] font-mono tracking-[0.1em] uppercase text-[#565f89]">Export Config</h2>
          <button
            onClick={onClose}
            className="text-zinc-600 hover:text-zinc-300 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex border-b border-white/[0.06] shrink-0">
          <button
            onClick={() => setTab('config')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-all duration-200 ${
              tab === 'config'
                ? 'text-zinc-200 border-b-2 border-white/30 bg-white/[0.03]'
                : 'text-zinc-600 hover:text-zinc-400'
            }`}
          >
            <FileJson size={14} />
            config
          </button>
          <button
            onClick={() => setTab('css')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-all duration-200 ${
              tab === 'css'
                ? 'text-zinc-200 border-b-2 border-white/30 bg-white/[0.03]'
                : 'text-zinc-600 hover:text-zinc-400'
            }`}
          >
            <FileText size={14} />
            style.css
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <pre className="bg-zinc-950 rounded-xl p-4 overflow-x-auto text-xs font-mono leading-relaxed text-zinc-400 whitespace-pre-wrap break-all max-h-[55vh] border border-white/[0.04]">
            <code>{activeText}</code>
          </pre>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/[0.06] shrink-0">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06] transition-all duration-200"
          >
            Close
          </button>
          <button
            onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white"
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
            {copied === (tab === 'config' ? 'json' : 'css') ? (
              <>
                <Check size={14} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy to Clipboard
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
