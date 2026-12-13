import React from 'react';
import { ShieldAlert } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-screen bg-[#020202] flex flex-col items-center justify-center text-center p-6">
    <div className="p-4 bg-slate-900 rounded-full mb-6 border border-slate-800">
        <ShieldAlert className="w-12 h-12 text-amber-600" />
    </div>
    <h1 className="text-4xl font-black text-white font-serif mb-2">404</h1>
    <h2 className="text-xl text-slate-400 font-serif tracking-widest uppercase mb-6">You have reached The Wall</h2>
    <p className="text-sm text-slate-500 max-w-xs mb-8">
      The page you seek does not exist in the known realms. Turn back before the white walkers find you.
    </p>
    <a href="/" className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-white rounded-lg font-bold text-xs uppercase tracking-widest transition-colors">
      Return to Safety
    </a>
  </div>
);

export default NotFound;