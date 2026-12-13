import React from 'react';
import { Check, FileText } from 'lucide-react';

const CandidateCard = ({ candidate, isSelected, onSelect, onViewManifesto }) => {
  if (!candidate) return null;

  return (
    <div 
      onClick={onSelect}
      className={`relative group cursor-pointer overflow-hidden rounded-xl transition-all duration-500 border-2 
      ${isSelected 
        ? 'border-amber-500 bg-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.2)] scale-[1.02]' 
        : 'border-slate-700 bg-slate-900/60 hover:border-blue-500/50 hover:shadow-lg hover:bg-slate-800'
      }`}
    >
      {/* Selection Glow Overlay */}
      {isSelected && (
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/10 to-transparent pointer-events-none"></div>
      )}

      <div className="flex items-start p-4 gap-5 relative z-10">
        
        {/* Avatar Container */}
        <div className="relative flex-shrink-0">
          <div className={`absolute -inset-1 rounded-full blur opacity-75 transition duration-500 ${
            isSelected ? 'bg-amber-500' : 'bg-slate-600 group-hover:bg-blue-500'
          }`}></div>
          
          {/* UPDATED: Increased size to w-24 h-24 (96px) */}
          <img 
            src={candidate.photo} 
            alt={candidate.name} 
            className="relative w-24 h-24 rounded-full bg-slate-950 border-2 border-slate-800 object-cover shadow-lg" 
          />
        </div>

        {/* Text Content */}
        <div className="flex-1 min-w-0 flex flex-col justify-center min-h-[6rem]">
          <h4 className={`font-bold text-xl truncate font-serif mb-1 ${
            isSelected ? 'text-amber-400' : 'text-slate-200 group-hover:text-blue-200'
          }`}>
            {candidate.name}
          </h4>
          
          {/* Tagline */}
          <p className="text-sm text-slate-400 line-clamp-2 italic font-serif opacity-90 border-l-2 border-slate-700 pl-3">
            "{candidate.manifesto}"
          </p>
          
          {/* View Manifesto Button */}
          {candidate.manifestoUrl && (
            <button 
              onClick={(e) => {
                e.stopPropagation(); 
                onViewManifesto(candidate);
              }}
              className="mt-3 text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 hover:bg-slate-800 transition-all w-fit"
            >
              <FileText className="w-3 h-3" /> View Manifesto
            </button>
          )}
        </div>
        
        {/* Checkmark Sigil */}
        <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
          isSelected 
            ? 'bg-amber-500 border-amber-500 scale-110' 
            : 'border-slate-600 bg-slate-800'
        }`}>
          {isSelected && <Check className="w-5 h-5 text-slate-900 stroke-[3]" />}
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;