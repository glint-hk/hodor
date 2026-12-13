import React from 'react';

const StepIndicator = ({ currentStep, totalSteps }) => {
  // Mapping step numbers to Stage Names for better UX
  const STEP_NAMES = [
    "The President",
    "The Secretaries",
    "The Senate",
    "Seal Your Vote"
  ];

  // Calculate percentage (Step 1 = 25%, Step 4 = 100%)
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto mb-10 px-4">
      
      {/* Header Info */}
      <div className="flex justify-between items-end mb-2">
        <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500">
          Progress
        </span>
        <div className="text-right">
          <span className="text-xs text-amber-500 font-bold uppercase tracking-wider font-serif">
            {STEP_NAMES[currentStep - 1]}
          </span>
          <span className="text-[10px] text-slate-600 ml-2 font-mono">
            {currentStep} / {totalSteps}
          </span>
        </div>
      </div>

      {/* The Bar Container (Dark Slot) */}
      <div className="h-3 w-full bg-slate-900 rounded-full border border-slate-700 p-[2px] shadow-inner relative overflow-hidden">
        
        {/* The Fill (Liquid Gold) */}
        <div 
          className="h-full bg-gradient-to-r from-amber-900 via-amber-600 to-amber-400 rounded-full relative transition-all duration-700 ease-out shadow-[0_0_10px_rgba(245,158,11,0.5)]"
          style={{ width: `${progressPercentage}%` }}
        >
          {/* Shimmer/Flow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full h-full animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
          
          {/* Leading Edge Sparkle */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-full bg-white/50 blur-[1px]"></div>
        </div>

      </div>
    </div>
  );
};

export default StepIndicator;