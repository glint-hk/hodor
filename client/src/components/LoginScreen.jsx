import React from 'react';
import { Shield, ChevronRight, Key } from 'lucide-react';

const LoginScreen = ({ onGoogleLogin }) => {
  return (
    <div className="min-h-screen bg-[#020202] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans text-slate-400">
      
      {/* --- BACKGROUND ATMOSPHERE --- */}
      {/* Subtle Vertical Lines for "Pillar" effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px)] bg-[size:100px_100%] pointer-events-none"></div>
      
      {/* Ambient Floor Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[300px] bg-amber-900/10 blur-[120px] pointer-events-none rounded-t-full"></div>

      <div className="w-full max-w-[380px] relative z-10 flex flex-col gap-6">
        
        {/* --- MAIN VAULT CARD --- */}
        <div className="bg-[#0a0a0a] border border-[#222] relative overflow-hidden shadow-2xl group">
            
            {/* The Gold Horizon Line */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-700 shadow-[0_0_15px_rgba(234,179,8,0.3)]"></div>

            <div className="p-8 pt-12 flex flex-col items-center text-center">
                
                {/* Brand Header */}
                <div className="mb-10 relative">
                    <div className="absolute -inset-4 bg-amber-500/5 blur-xl rounded-full"></div>
                    <h1 className="relative text-5xl font-black text-white tracking-tighter" style={{ fontFamily: 'Cinzel, serif' }}>
                        HODOR
                    </h1>
                    <div className="flex items-center justify-center gap-3 mt-3">
                        <div className="h-px w-6 bg-amber-800/50"></div>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-amber-600 font-bold">
                            Official Election Portal
                        </span>
                        <div className="h-px w-6 bg-amber-800/50"></div>
                    </div>
                </div>

                {/* Status Indicator */}
                <div className="w-full bg-[#111] border border-[#222] p-4 mb-8 flex items-start gap-3 text-left">
                    <div className="mt-1 p-1 bg-green-900/20 rounded border border-green-900/50">
                        <Shield className="w-3 h-3 text-green-500" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-200 font-bold uppercase tracking-wider mb-1">Voting Active</p>
                        <p className="text-[10px] text-slate-500 leading-relaxed">
                            System is accepting ballots from verified Institute accounts only.
                        </p>
                    </div>
                </div>

                {/* Login Button */}
                <button 
                    onClick={onGoogleLogin}
                    className="w-full bg-white hover:bg-amber-50 text-black font-bold py-4 px-6 flex items-center justify-between transition-all duration-300 group/btn border border-transparent hover:border-amber-200"
                >
                    <div className="flex items-center gap-3">
                        {/* Minimal Google Icon */}
                        <svg className="w-4 h-4 text-black" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
                        <span className="tracking-widest text-xs uppercase font-extrabold">Google Login</span>
                    </div>
                    <Key className="w-4 h-4 text-slate-400 group-hover/btn:text-amber-600 transition-colors" />
                </button>

            </div>
            
            {/* Bottom Tech Detail */}
            <div className="bg-[#050505] py-3 px-8 border-t border-[#222] flex justify-between items-center text-[9px] font-mono text-slate-600 uppercase">
                <span>Ref: SC-2025-V1</span>
                <span>Encrypted</span>
            </div>
        </div>

        {/* --- FOOTER --- */}
        <div className="mt-12 text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <p className="text-[10px] text-slate-600 font-medium uppercase tracking-widest opacity-70">
            Engineered for Democracy
          </p>
          <p className="text-xs text-slate-500 mt-2 font-medium tracking-wide flex items-center justify-center gap-1.5">
            Made with <span className="text-red-500 animate-pulse text-sm">♥️</span> by 
            <span className="text-amber-600 font-bold tracking-wider relative group cursor-default" style={{ fontFamily: 'Cinzel, serif' }}>
              Team SynapsE
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber-600 transition-all group-hover:w-full"></span>
            </span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginScreen;