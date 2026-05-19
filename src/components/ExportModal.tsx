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
      <div className="bg-[#1a1a24]/95 backdrop-blur-xl border border-white/[0.08] rounded-xl shadow-2xl shadow-black/40 w-[680px] max-w-[95vw] max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] shrink-0">
          <h2 className="text-sm font-semibold text-[#cdd6f4]">Export Config</h2>
          <button
            onClick={onClose}
            className="text-[#585b70] hover:text-[#cdd6f4] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/[0.06] shrink-0">
          <button
            onClick={() => setTab('config')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors ${
              tab === 'config'
                ? 'text-[#89b4fa] border-b-2 border-[#89b4fa] bg-[#89b4fa]/5'
                : 'text-[#585b70] hover:text-[#a6adc8]'
            }`}
          >
            <FileJson size={14} />
            config
          </button>
          <button
            onClick={() => setTab('css')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors ${
              tab === 'css'
                ? 'text-[#89b4fa] border-b-2 border-[#89b4fa] bg-[#89b4fa]/5'
                : 'text-[#585b70] hover:text-[#a6adc8]'
            }`}
          >
            <FileText size={14} />
            style.css
          </button>
        </div>

        {/* Code block */}
        <div className="flex-1 overflow-auto p-4">
          <pre className="bg-[#0f0f15] rounded-lg p-4 overflow-x-auto text-xs font-mono leading-relaxed text-[#a6adc8] whitespace-pre-wrap break-all max-h-[55vh] border border-white/[0.04]">
            <code>{activeText}</code>
          </pre>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t border-white/[0.06] shrink-0">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#a6adc8] hover:bg-white/[0.06] transition-colors"
          >
            Close
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#89b4fa] to-[#b4d0fb] hover:from-[#74c7ec] hover:to-[#89b4fa] shadow-lg shadow-[#89b4fa]/20 hover:shadow-[#89b4fa]/40 transition-all duration-200"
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
