import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="border-2 border-slate-800 bg-slate-900/50 rounded-xl p-4 flex items-start gap-5 animate-pulse">
      {/* Avatar Circle */}
      <div className="w-24 h-24 rounded-full bg-slate-800"></div>
      
      {/* Text Lines */}
      <div className="flex-1 space-y-3 py-2">
        <div className="h-6 w-3/4 bg-slate-800 rounded"></div>
        <div className="h-3 w-full bg-slate-800/50 rounded"></div>
        <div className="h-3 w-5/6 bg-slate-800/50 rounded"></div>
        <div className="h-8 w-32 bg-slate-800 rounded mt-2"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;