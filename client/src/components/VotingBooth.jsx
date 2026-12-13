import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, Check, LogOut, Lock, ChevronLeft, ChevronRight, Info, AlertCircle, Loader2, Scroll } from 'lucide-react';
import { ROLES, SENATOR_LIMIT } from '../constants/roles';
import CandidateCard from './CandidateCard';
import StepIndicator from './StepIndicator';
import ManifestoModal from './ManifestoModal';
import { useNotification } from '../context/NotificationContext';

const VotingBooth = ({ user, onLogout, googleToken }) => {
  const { showNotification } = useNotification();
  const [step, setStep] = useState(1);
  const [viewingCandidate, setViewingCandidate] = useState(null);
  
  const [candidatesData, setCandidatesData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selections, setSelections] = useState({
    [ROLES.PRESIDENT]: null,
    [ROLES.TREASURER]: null,
    [ROLES.MESS]: null,
    [ROLES.CULTURAL]: null,
    [ROLES.EVENTS]: null,
    [ROLES.SPORTS]: null,
    [ROLES.INFRA]: null,
    [ROLES.SENATE]: [] 
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasVoted, setHasVoted] = useState(user.hasVoted);
  const [receipt, setReceipt] = useState(null);

  const COUNCIL_ROLES = [
    ROLES.TREASURER, ROLES.MESS, ROLES.CULTURAL, 
    ROLES.EVENTS, ROLES.SPORTS, ROLES.INFRA
  ];

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('/api/election/candidates');
        if (res.data.success) {
          setCandidatesData(res.data.candidates);
        }
      } catch (err) {
        console.error("Failed to fetch candidates", err);
        showNotification("Error loading ballot. Please refresh.", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- HANDLERS ---

  const handleSingleSelect = (role, candidateId) => {
    setSelections(prev => {
      if (prev[role] === candidateId) {
        return { ...prev, [role]: null };
      }
      return { ...prev, [role]: candidateId };
    });
  };

  const handleSenateSelect = (candidateId) => {
    setSelections(prev => {
      const current = prev[ROLES.SENATE];
      if (current.includes(candidateId)) {
        return { ...prev, [ROLES.SENATE]: current.filter(id => id !== candidateId) };
      }
      if (current.length >= SENATOR_LIMIT) {
        showNotification(`Limit Reached: You can select exactly ${SENATOR_LIMIT} Senators.`, 'error');
        return prev;
      }
      return { ...prev, [ROLES.SENATE]: [...current, candidateId] };
    });
  };

  const validateCurrentStep = () => {
    if (step === 1 && !selections[ROLES.PRESIDENT]) {
      showNotification("Mandatory: Please select a President.", 'error');
      return false;
    }
    if (step === 2) {
      const missingRole = COUNCIL_ROLES.find(role => !selections[role]);
      if (missingRole) {
        showNotification(`Mandatory: Selection missing for '${missingRole}'.`, 'error');
        return false;
      }
    }
    if (step === 3) {
      const count = selections[ROLES.SENATE].length;
      if (count !== SENATOR_LIMIT) {
        showNotification(`You selected ${count} Senators. Exact ${SENATOR_LIMIT} required.`, 'error');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setStep(prev => prev + 1);
    }
  };

  const submitVote = async () => {
    if (!validateCurrentStep()) return;
    setIsSubmitting(true);
    
    try {
        const payload = { selections: selections };
        const res = await axios.post('/api/election/vote', payload, {
            headers: { Authorization: `Bearer ${googleToken}` }
        });
        
        if (res.data.success) {
            setReceipt(res.data.receipt);
            setHasVoted(true);
        }
    } catch (err) {
        console.error(err);
        showNotification(err.response?.data?.message || "Vote failed. Try again.", "error");
    } finally {
        setIsSubmitting(false);
    }
  };

  // --- RENDER HELPERS ---

  const renderCandidateGrid = (role, isMulti = false) => {
    const list = candidatesData && candidatesData[role] ? candidatesData[role] : [];

    if (list.length === 0) {
        return (
            <div className="p-8 text-center border border-dashed border-[#333] rounded-xl bg-[#080808]">
                <p className="text-slate-500 italic font-medium">No candidates filed nominations for {role}.</p>
            </div>
        );
    }

    return (
        <div className="grid md:grid-cols-1 gap-4 mt-6">
        {list.map(c => (
            <CandidateCard 
            key={c.id} 
            candidate={c} 
            isSelected={isMulti ? selections[role].includes(c.id) : selections[role] === c.id}
            onSelect={() => isMulti ? handleSenateSelect(c.id) : handleSingleSelect(role, c.id)}
            onViewManifesto={(cand) => setViewingCandidate(cand)}
            />
        ))}
        </div>
    );
  };

  // --- LOADING ---
  if (loading) {
      return (
          <div className="min-h-screen bg-[#020202] flex flex-col items-center justify-center text-amber-600 font-sans">
              <Loader2 className="w-12 h-12 animate-spin mb-4" />
              <p className="tracking-[0.3em] text-sm font-bold uppercase">Accessing Secure Vault...</p>
          </div>
      );
  }

  // --- SUCCESS SCREEN ---
  if (hasVoted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-[#020202] relative overflow-hidden font-sans">
        {/* Background FX */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-green-900/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="w-full max-w-lg bg-[#0a0a0a] rounded-none border border-[#222] p-10 text-center relative shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-600 to-transparent"></div>
          
          <div className="mx-auto bg-green-900/10 w-24 h-24 rounded-full flex items-center justify-center mb-8 ring-1 ring-green-500/20">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          
          <h2 className="text-4xl font-black text-white mb-3 tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Vote Sealed</h2>
          <p className="text-slate-400 mb-10 text-sm leading-relaxed">
            Your ballot has been encrypted and stored in the immutable ledger.
          </p>
          
          <div className="bg-[#050505] p-6 border border-[#222] mb-10 relative group">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold">Transaction Reference</p>
            <p className="font-mono text-xl font-bold text-amber-500 tracking-wider group-hover:text-amber-400 transition-colors">
                {receipt || "HDR-PENDING"}
            </p>
          </div>

          <button 
            onClick={onLogout} 
            className="w-full py-4 bg-white hover:bg-slate-200 text-black font-bold uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3"
          >
            <LogOut className="w-4 h-4" /> Depart Securely
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020202] text-slate-300 pb-32 font-sans selection:bg-amber-900/30">
        
      {/* --- BACKGROUND FX --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px)] bg-[size:100px_100%] pointer-events-none fixed"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[400px] bg-amber-900/5 blur-[120px] pointer-events-none rounded-b-full fixed"></div>

      <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        
        {/* --- HEADER --- */}
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-[#222]">
          <div>
             <div className="flex items-center gap-3 mb-2">
                <div className="p-1.5 bg-amber-900/20 rounded border border-amber-900/50">
                    <Shield className="w-4 h-4 text-amber-500" />
                </div>
                <span className="font-bold text-[10px] tracking-[0.3em] uppercase text-slate-500">Official Portal</span>
             </div>
             <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>
               Election <span className="text-amber-700">2025</span>
             </h1>
          </div>
          
          <div className="text-right">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-bold">Voter ID</p>
            <p className="font-bold text-white text-lg tracking-wide">{user.name}</p>
            <button 
                onClick={onLogout} 
                className="text-[10px] font-bold text-red-500 hover:text-red-400 uppercase tracking-widest flex items-center justify-end gap-2 ml-auto transition-colors mt-2 opacity-60 hover:opacity-100"
            >
                Logout <LogOut className="w-3 h-3" />
            </button>
          </div>
        </div>

        <StepIndicator currentStep={step} totalSteps={4} />

        {/* --- MAIN VAULT CONTAINER --- */}
        <div className="bg-[#0a0a0a] border border-[#222] rounded-none shadow-2xl relative">
          
          {/* Top Gold Line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-800 to-transparent opacity-50"></div>

          <div className="p-6 md:p-12">
            
            {/* STEP 1: PRESIDENT */}
            {step === 1 && (
                <div className="animate-fade-in">
                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10 border-b border-[#222] pb-8">
                        <div className="w-16 h-16 bg-[#111] border border-[#333] flex items-center justify-center rounded-full shrink-0">
                            <span className="text-2xl font-serif text-amber-600">I</span>
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-white mb-2" style={{ fontFamily: 'Cinzel, serif' }}>The President</h2>
                            <p className="text-slate-400 max-w-xl leading-relaxed">
                                Choose the President for the Student Council.
                            </p>
                        </div>
                    </div>
                    {renderCandidateGrid(ROLES.PRESIDENT)}
                </div>
            )}

            {/* STEP 2: SECRETARIES */}
            {step === 2 && (
                <div className="space-y-20 animate-fade-in">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: 'Cinzel, serif' }}>The Council</h2>
                        <p className="text-slate-400">Select the secretaries for the Student Council.</p>
                    </div>
                    
                    {COUNCIL_ROLES.map((role, idx) => (
                        <div key={role} className="relative pl-6 border-l border-[#222]">
                            <h3 className="text-xl font-bold text-white mb-6 tracking-wide flex items-center gap-4">
                                <span className="text-amber-600 text-sm uppercase tracking-widest font-mono">0{idx + 1}</span>
                                {role}
                            </h3>
                            {renderCandidateGrid(role)}
                        </div>
                    ))}
                </div>
            )}

            {/* STEP 3: SENATE */}
            {step === 3 && (
                <div className="animate-fade-in">
                    <div className="sticky top-0 bg-[#0a0a0a]/95 backdrop-blur-xl z-30 py-6 -mx-6 px-6 md:-mx-12 md:px-12 border-b border-[#222] mb-10 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div>
                           <h2 className="text-3xl font-black text-white" style={{ fontFamily: 'Cinzel, serif' }}>The Senate</h2>
                           <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest font-bold flex items-center gap-2">
                             <Info className="w-3 h-3" /> Select exactly {SENATOR_LIMIT} members
                           </p>
                        </div>
                        
                        {/* Counter Widget */}
                        <div className={`flex items-center gap-4 px-6 py-3 border transition-all ${
                            selections[ROLES.SENATE].length === SENATOR_LIMIT 
                            ? 'bg-green-900/10 border-green-800 text-green-500' 
                            : 'bg-[#111] border-[#333] text-slate-400'
                        }`}>
                            <span className="text-[10px] uppercase font-bold tracking-widest">Selection Count</span>
                            <div className="h-4 w-px bg-current opacity-20"></div>
                            <span className="text-xl font-mono font-bold tracking-tighter">
                                {selections[ROLES.SENATE].length} <span className="text-sm opacity-50">/ {SENATOR_LIMIT}</span>
                            </span>
                        </div>
                    </div>
                    
                    {renderCandidateGrid(ROLES.SENATE, true)}
                </div>
            )}

            {/* STEP 4: REVIEW */}
            {step === 4 && (
                <div className="animate-fade-in max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="w-16 h-16 bg-amber-900/10 border border-amber-900/30 flex items-center justify-center rounded-full mx-auto mb-6">
                            <Scroll className="w-8 h-8 text-amber-600" />
                        </div>
                        <h2 className="text-3xl font-black text-white mb-2" style={{ fontFamily: 'Cinzel, serif' }}>Confirm Ballot</h2>
                        <p className="text-slate-500 text-sm">Review your allegiances before sealing the vote.</p>
                    </div>
                    
                    <div className="border border-[#222] bg-[#050505] divide-y divide-[#222]">
                        {/* Single Roles Review */}
                        {Object.values(ROLES).filter(r => r !== ROLES.SENATE).map((role) => {
                            const selectionId = selections[role];
                            const candidate = candidatesData && candidatesData[role]?.find(c => c.id === selectionId);
                            
                            return (
                                <div key={role} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-[#080808] transition-colors gap-4">
                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest w-1/3">{role}</span>
                                    <div className="flex items-center gap-4 flex-1 sm:justify-end">
                                        {candidate ? (
                                            <>
                                                <span className="font-bold text-lg text-white text-right">{candidate.name}</span>
                                                <div className="w-10 h-10 rounded bg-[#111] border border-[#333] overflow-hidden">
                                                    <img src={candidate.photo} alt="" className="w-full h-full object-cover" />
                                                </div>
                                            </>
                                        ) : (
                                            <span className="text-red-500 font-bold flex items-center gap-2 text-xs uppercase tracking-widest">
                                              <AlertCircle className="w-3 h-3" /> Selection Missing
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                        
                        {/* Senate Review */}
                        <div className="p-8 bg-[#080808]">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-amber-600 font-black uppercase tracking-widest text-sm">The Senate</span>
                                <span className="text-[10px] font-bold bg-[#111] border border-[#333] px-3 py-1 text-slate-400">
                                    {selections[ROLES.SENATE].length} / {SENATOR_LIMIT} SELECTED
                                </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {selections[ROLES.SENATE].map(id => {
                                    const c = candidatesData && candidatesData[ROLES.SENATE]?.find(cand => cand.id === id);
                                    return (
                                        <div key={id} className="flex items-center gap-3 bg-[#050505] border border-[#222] p-3">
                                            <div className="w-8 h-8 rounded bg-[#111] overflow-hidden">
                                                <img src={c?.photo} alt="" className="w-full h-full object-cover opacity-80" />
                                            </div>
                                            <span className="font-medium text-slate-300 text-sm truncate">
                                                {c ? c.name : "Unknown"}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 p-4 border border-blue-900/30 bg-blue-900/5 flex gap-4 items-start">
                        <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-blue-400 font-bold text-xs uppercase tracking-wider mb-1">Final Warning</p>
                          <p className="text-slate-400 text-sm leading-relaxed">This action is irreversible. Once sealed, your vote is encrypted and cannot be changed.</p>
                        </div>
                    </div>
                </div>
            )}
          </div>
        </div>

        {/* --- FOOTER NAV --- */}
        <div className="fixed bottom-0 left-0 w-full bg-[#020202]/90 backdrop-blur-xl border-t border-[#222] p-4 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <button
              disabled={step === 1}
              onClick={() => setStep((s) => s - 1)}
              className={`flex items-center gap-2 px-6 py-3 font-bold uppercase tracking-widest text-xs transition-all ${
                step === 1
                  ? "text-[#333] cursor-not-allowed"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            
            <p className="text-slate-600 text-[10px] font-medium tracking-widest hidden sm:block">
              Made with <span className="text-red-900">♥️</span> by <span className="text-amber-800 font-bold">Team SynapsE</span>
            </p>

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="bg-white hover:bg-slate-200 text-black px-8 py-4 flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all uppercase tracking-widest text-xs font-black"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={submitVote}
                disabled={isSubmitting}
                className="bg-amber-600 hover:bg-amber-500 text-black px-10 py-4 flex items-center gap-3 shadow-[0_0_20px_rgba(217,119,6,0.3)] hover:shadow-[0_0_30px_rgba(217,119,6,0.5)] transition-all uppercase tracking-widest text-xs font-black"
              >
                {isSubmitting ? "Encrypting..." : "Seal Vote"} {!isSubmitting && <Lock className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* PDF Modal */}
        <ManifestoModal 
          isOpen={!!viewingCandidate} 
          candidate={viewingCandidate} 
          onClose={() => setViewingCandidate(null)} 
        />
      </div>
    </div>
  );
};

export default VotingBooth;