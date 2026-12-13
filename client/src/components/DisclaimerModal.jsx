import React from 'react';
import Modal from './Modal';
import { ShieldAlert, AlertTriangle, Info } from 'lucide-react';

const DisclaimerModal = ({ isOpen, onAccept }) => {
  return (
    <Modal
      isOpen={isOpen}
      title="Election Integrity Pledge"
      footer={
        <button 
          onClick={onAccept}
          className="relative w-full overflow-hidden group bg-gradient-to-b from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg border border-amber-500/50 transition-all"
        >
          <span className="relative flex items-center justify-center gap-2 uppercase tracking-widest font-sans text-sm">
            I Understand & Agree to Vote
          </span>
        </button>
      }
    >
      {/* SCROLLABLE CONTAINER */}
      <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        
        <div className="flex flex-col items-center text-center mb-6">
          <div className="bg-slate-800 p-4 rounded-full mb-3 border-2 border-amber-600 shadow-[0_0_15px_rgba(180,83,9,0.3)]">
            <ShieldAlert className="w-10 h-10 text-amber-500" />
          </div>
          <h4 className="text-xl font-bold text-white tracking-wide font-sans">Mandatory Voting Rules</h4>
          <p className="text-xs font-bold text-amber-500 uppercase tracking-widest mt-1 border-b border-slate-700 pb-2">
            Strictly Enforced by the Senate
          </p>
        </div>
        
        <div className="space-y-5 text-sm text-slate-200">
          
          {/* Rule 1: Eligibility */}
          <div className="bg-slate-800 p-4 rounded border border-blue-500/30 flex gap-3">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-blue-300 text-xs uppercase mb-1 tracking-wider">Eligibility</p>
              <p className="text-slate-300 leading-relaxed">
                Only <strong className="text-white">First Year PGP & ABM students</strong> are authorized to cast votes in this election.
              </p>
            </div>
          </div>

          {/* Rule 2: Penalty */}
          <div className="bg-slate-800 p-4 rounded border border-red-500/30 flex gap-3">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-400 text-xs uppercase mb-1 tracking-wider">Penalty for Non-Participation</p>
              <p className="text-slate-300 leading-relaxed">
                Voting is <strong>mandatory</strong>. Failure to cast a vote will result in a deduction of <strong className="text-red-300">25 Bid Points</strong>.
              </p>
            </div>
          </div>

          {/* Rule 3: Exceptions & NOTA */}
          <div className="bg-slate-900 p-5 rounded border border-slate-700 text-xs space-y-3 text-slate-300 leading-relaxed">
            <p className="flex items-start gap-2">
              <span className="text-amber-500 font-bold uppercase min-w-[90px]">Exemptions:</span> 
              <span>
                If you are unavailable to vote, you must inform the <strong>Senate</strong> in advance with a valid reason and proof. Alternate arrangements will be made.
              </span>
            </p>
            <div className="h-px bg-slate-800 w-full"></div>
            <p className="flex items-start gap-2">
              <span className="text-amber-500 font-bold uppercase min-w-[90px]">NOTA Rule:</span> 
              <span>
                "None of the Above" is available for all roles. If NOTA receives <strong>&gt;50%</strong> of the votes, a re-election will be held for that position.
              </span>
            </p>
          </div>

          <div className="text-xs text-center text-slate-400 pt-4 pb-2 italic border-t border-slate-800 mt-2">
            By clicking the button below, you certify that you are the legitimate owner of this Student ID and will cast your vote independently.
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DisclaimerModal;