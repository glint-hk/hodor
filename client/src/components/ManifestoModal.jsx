import React from 'react';
import { X, ExternalLink, FileText, Download, Scroll } from 'lucide-react';

const ManifestoModal = ({ isOpen, onClose, candidate }) => {
  if (!isOpen || !candidate) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-fade-in">
      {/* Dark Misted Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden ring-1 ring-slate-800">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950/80">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-slate-800 border border-slate-700 rounded-full shadow-inner">
                <Scroll className="w-5 h-5 text-amber-500" />
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-200 font-serif tracking-wide">{candidate.name}</h3>
                <p className="text-[10px] text-slate-500 uppercase tracking-[0.15em]">{candidate.role} Manifesto</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-500 hover:text-red-400"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        {/* PDF Viewer Area */}
        <div className="flex-1 bg-slate-800 relative flex items-center justify-center p-1">
            {candidate.manifestoUrl ? (
                <object
                    data={candidate.manifestoUrl}
                    type="application/pdf"
                    className="w-full h-full rounded border border-slate-700"
                >
                    {/* Fallback for Mobile */}
                    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-slate-900 w-full">
                        <FileText className="w-16 h-16 mb-4 text-slate-600" />
                        <h4 className="text-lg font-bold text-slate-300 mb-2 font-serif">Raven Not Received</h4>
                        <p className="text-slate-500 mb-6 max-w-md text-sm">
                            Your device cannot display the scroll directly. 
                            Please open it externally.
                        </p>
                        <a 
                            href={candidate.manifestoUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-slate-800 border border-slate-600 text-amber-500 px-6 py-3 rounded-lg font-bold flex items-center gap-2 hover:bg-slate-700 transition-colors uppercase text-xs tracking-widest"
                        >
                            <ExternalLink className="w-4 h-4" /> Open Scroll
                        </a>
                    </div>
                </object>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-600">
                    <Scroll className="w-16 h-16 mb-4 opacity-20" />
                    <p className="font-serif italic">No Manifesto Uploaded.</p>
                </div>
            )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex justify-between items-center">
            <span className="text-[10px] text-slate-600 hidden sm:block uppercase tracking-wider">
                Powered by the Browser Engine
            </span>
            {candidate.manifestoUrl && (
                <div className="flex gap-3 w-full sm:w-auto">
                    <a 
                        href={candidate.manifestoUrl} 
                        download 
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 text-xs font-bold text-slate-400 hover:text-white px-4 py-2 border border-slate-700 rounded hover:bg-slate-800 transition-colors uppercase tracking-wide"
                    >
                        <Download className="w-4 h-4" /> Download
                    </a>
                    <a 
                        href={candidate.manifestoUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 text-xs font-bold text-slate-900 bg-amber-600 hover:bg-amber-500 px-4 py-2 rounded transition-colors uppercase tracking-wide shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                    >
                        <ExternalLink className="w-4 h-4" /> Full Screen
                    </a>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ManifestoModal;