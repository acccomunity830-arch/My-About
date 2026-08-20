import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileCode, Copy, Check, Printer, Download, Terminal, Code2 } from 'lucide-react';
import { ALL_SOURCE_FILES } from '../data/sourceCodeData';

interface SourceCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourceCodeModal: React.FC<SourceCodeModalProps> = ({ isOpen, onClose }) => {
  const fileKeys = Object.keys(ALL_SOURCE_FILES);
  const [activeFile, setActiveFile] = useState<string>(fileKeys[0] || 'src/App.tsx');
  const [copiedFile, setCopiedFile] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  if (!isOpen) return null;

  const currentCode = ALL_SOURCE_FILES[activeFile as keyof typeof ALL_SOURCE_FILES] || '';

  const handleCopyCurrent = () => {
    navigator.clipboard.writeText(currentCode);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  const handleCopyAll = () => {
    let fullText = '=== FEBRIANSYAH AZHARI - SOURCE CODE PORTFOLIO ===\n\n';
    fileKeys.forEach((k) => {
      fullText += `\n/* ========================================= */\n/* FILE: ${k} */\n/* ========================================= */\n\n${ALL_SOURCE_FILES[k as keyof typeof ALL_SOURCE_FILES]}\n\n`;
    });
    navigator.clipboard.writeText(fullText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleDownloadTxt = () => {
    let fullText = '=== FEBRIANSYAH AZHARI - SOURCE CODE PORTFOLIO ===\n';
    fullText += `Generated at: ${new Date().toLocaleString()}\n`;
    fullText += `Owner: Febriansyah Azhari (acccomunity830@gmail.com)\n\n`;

    fileKeys.forEach((k) => {
      fullText += `\n==================================================\n`;
      fullText += `FILE: ${k}\n`;
      fullText += `==================================================\n\n`;
      fullText += ALL_SOURCE_FILES[k as keyof typeof ALL_SOURCE_FILES] + '\n\n';
    });

    const blob = new Blob([fullText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Febriansyah_Azhari_Portfolio_SourceCode.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrintPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      window.print();
      return;
    }

    let htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Febriansyah Azhari - Source Code Portfolio (PDF)</title>
        <style>
          @page { size: A4; margin: 12mm; }
          body { font-family: monospace; font-size: 11px; color: #111; line-height: 1.4; padding: 10px; }
          .header { border-bottom: 2px solid #6366f1; padding-bottom: 10px; margin-bottom: 20px; font-family: sans-serif; }
          .header h1 { margin: 0 0 5px 0; color: #4338ca; font-size: 18px; }
          .file-block { margin-bottom: 25px; page-break-inside: avoid; border: 1px solid #ccc; border-radius: 6px; overflow: hidden; }
          .file-title { background: #e0e7ff; color: #3730a3; padding: 6px 12px; font-weight: bold; font-size: 12px; border-bottom: 1px solid #c7d2fe; }
          pre { margin: 0; padding: 10px; background: #fafafa; white-space: pre-wrap; word-break: break-all; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Febriansyah Azhari - Dokumentasi & Source Code</h1>
          <div>Web & Game Developer • 3D Artist | Email: acccomunity830@gmail.com | WA: 085693279701</div>
        </div>
    `;

    fileKeys.forEach((key) => {
      const code = ALL_SOURCE_FILES[key as keyof typeof ALL_SOURCE_FILES];
      const safeCode = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      htmlContent += `
        <div class="file-block">
          <div class="file-title">📁 ${key}</div>
          <pre><code>${safeCode}</code></pre>
        </div>
      `;
    });

    htmlContent += `
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-5xl h-[90vh] flex flex-col bg-[#0f0721] border border-purple-500/40 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.3)] overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#180d38] border-b border-purple-500/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-600/30 border border-purple-400/40 text-purple-300">
              <Code2 size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>Source Code & PDF Exporter</span>
                <span className="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30">
                  {fileKeys.length} Files
                </span>
              </h2>
              <p className="text-xs text-purple-300/70">
                Febriansyah Azhari • Portfolio Codebase
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintPDF}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-[0_0_12px_rgba(168,85,247,0.4)] transition-all cursor-pointer"
              title="Cetak atau Simpan langsung ke PDF"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Cetak ke PDF</span>
            </button>

            <button
              onClick={handleDownloadTxt}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-purple-200 bg-purple-950/70 hover:bg-purple-900 border border-purple-500/40 transition-all cursor-pointer"
              title="Download file text berisi semua source code"
            >
              <Download size={14} />
              <span className="hidden sm:inline">Download .TXT</span>
            </button>

            <button
              onClick={handleCopyAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-purple-200 bg-purple-950/70 hover:bg-purple-900 border border-purple-500/40 transition-all cursor-pointer"
              title="Salin seluruh isi kode ke clipboard"
            >
              {copiedAll ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span className="hidden sm:inline">{copiedAll ? 'Tersalin!' : 'Salin Semua'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-purple-300 hover:text-white hover:bg-purple-900/50 border border-transparent hover:border-purple-500/30 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Body: Two column layout */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Sidebar file tree */}
          <div className="w-full md:w-64 bg-[#12082b] border-r border-purple-500/20 flex flex-col shrink-0 overflow-y-auto max-h-40 md:max-h-full">
            <div className="p-3 border-b border-purple-500/20 text-[11px] font-bold text-purple-400 font-mono tracking-wider flex items-center gap-1.5">
              <Terminal size={13} />
              <span>FILE EXPLORER</span>
            </div>
            <div className="p-2 space-y-1">
              {fileKeys.map((file) => {
                const isActive = activeFile === file;
                const isComponent = file.includes('components/');
                const fileName = file.split('/').pop();
                return (
                  <button
                    key={file}
                    onClick={() => setActiveFile(file)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-purple-600/40 text-white border border-purple-500/50 font-semibold shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                        : 'text-purple-200/70 hover:bg-purple-950/40 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <FileCode size={13} className={isActive ? 'text-pink-400' : 'text-purple-400'} />
                      <span className="truncate">{fileName}</span>
                    </div>
                    <span className="text-[10px] text-purple-400/60 ml-1">
                      {isComponent ? 'cmp' : file.endsWith('.json') ? 'json' : 'src'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Code Viewer Panel */}
          <div className="flex-1 flex flex-col bg-[#0a0418] overflow-hidden">
            <div className="px-4 py-2 bg-[#150a32] border-b border-purple-500/20 flex items-center justify-between">
              <span className="text-xs font-mono text-purple-300 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                {activeFile}
              </span>
              <button
                onClick={handleCopyCurrent}
                className="flex items-center gap-1 px-2.5 py-1 rounded text-xs text-purple-300 hover:text-white bg-purple-950/60 hover:bg-purple-900 border border-purple-500/30 cursor-pointer"
              >
                {copiedFile ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                <span>{copiedFile ? 'Tersalin' : 'Salin File Ini'}</span>
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 font-mono text-xs text-purple-100 bg-[#090314] leading-relaxed selection:bg-purple-600">
              <pre className="font-mono whitespace-pre">{currentCode}</pre>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-3 bg-[#13072f] border-t border-purple-500/30 flex flex-wrap items-center justify-between gap-2 text-xs text-purple-300/80 font-mono">
          <span>💡 Tip: Tekan tombol <strong>"Cetak ke PDF"</strong> untuk menyimpan seluruh source code ke format PDF.</span>
          <span>Febriansyah Azhari © 2026</span>
        </div>
      </motion.div>
    </div>
  );
};
