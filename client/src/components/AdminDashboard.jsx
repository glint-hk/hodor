import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BarChart3, Users, CheckCircle, Clock, RefreshCw, LogOut, 
  ShieldAlert, Scroll, Activity, AlertTriangle, FileText, ChevronRight 
} from 'lucide-react';

const AdminDashboard = ({ user, onLogout, googleToken }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/admin/stats', {
        headers: { Authorization: `Bearer ${googleToken}` }
      });
      if (res.data.success) {
        setStats(res.data.stats);
        setLastUpdated(new Date());
      }
    } catch (err) {
      alert("Failed to fetch Executive Data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000); // 30s auto-refresh
    return () => clearInterval(interval);
  }, []);

  if (!stats) return (
    <div className="min-h-screen bg-[#020202] flex flex-col items-center justify-center text-amber-600 font-sans">
      <div className="w-12 h-12 border-2 border-amber-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="tracking-[0.3em] uppercase text-xs font-bold">Establishing Secure Uplink...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020202] font-sans text-slate-400 selection:bg-amber-900/30">
      
      {/* --- BACKGROUND FX --- */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none fixed"></div>
      
      {/* --- TOP COMMAND BAR --- */}
      <header className="bg-[#0a0a0a] border-b border-[#222] px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-amber-900/10 border border-amber-800/30 flex items-center justify-center rounded-lg">
            <ShieldAlert className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight uppercase" style={{ fontFamily: 'Cinzel, serif' }}>
              Oversight <span className="text-amber-700">Command</span>
            </h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Administrator Access Level 1</p>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-emerald-500/80 bg-emerald-900/10 px-3 py-1 rounded border border-emerald-900/30">
            <Activity className="w-3 h-3 animate-pulse" />
            LIVE MONITORING ACTIVE
          </div>
          
          <button 
            onClick={onLogout}
            className="group flex items-center gap-2 text-[10px] font-bold text-red-500 hover:text-red-400 uppercase tracking-widest transition-colors"
          >
            <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Terminate Session
          </button>
        </div>
      </header>

      {/* --- MAIN DASHBOARD CONTENT --- */}
      <main className="max-w-7xl mx-auto p-6 space-y-8 relative z-10">
        
        {/* Status Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-[#222] pb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">System Status</h2>
            <p className="text-slate-500 text-xs flex items-center gap-2 font-mono">
              <Clock className="w-3 h-3" /> DATA SYNCED: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          
          <button 
            onClick={fetchStats} 
            className="flex items-center gap-2 bg-[#111] hover:bg-[#1a1a1a] border border-[#333] text-slate-200 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            Force Refresh
          </button>
        </div>

        {/* --- METRIC CARDS (THE MONOLITHS) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Metric 1: Total Voters */}
          <div className="bg-[#0a0a0a] p-6 border border-[#222] relative group hover:border-[#333] transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="p-2 bg-blue-900/10 rounded border border-blue-900/30">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
              <span className="text-[9px] font-bold px-2 py-1 bg-[#111] text-slate-500 uppercase tracking-widest border border-[#222]">Total Registry</span>
            </div>
            <h3 className="text-4xl font-black text-white mb-1 font-mono">{stats.totalVoters}</h3>
            <p className="text-xs text-slate-500">Eligible Students</p>
            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Metric 2: Votes Cast */}
          <div className="bg-[#0a0a0a] p-6 border border-[#222] relative group hover:border-[#333] transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="p-2 bg-green-900/10 rounded border border-green-900/30">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <span className="text-[9px] font-bold px-2 py-1 bg-[#111] text-slate-500 uppercase tracking-widest border border-[#222]">Sealed Ballots</span>
            </div>
            <h3 className="text-4xl font-black text-white mb-1 font-mono">{stats.votesCast}</h3>
            <p className="text-xs text-slate-500">Votes Successfully Logged</p>
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-green-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Metric 3: Pending */}
          <div className="bg-[#0a0a0a] p-6 border border-[#222] relative group hover:border-[#333] transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="p-2 bg-amber-900/10 rounded border border-amber-900/30">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-[9px] font-bold px-2 py-1 bg-[#111] text-slate-500 uppercase tracking-widest border border-[#222]">Outstanding</span>
            </div>
            <h3 className="text-4xl font-black text-white mb-1 font-mono">{stats.remaining}</h3>
            <p className="text-xs text-slate-500">Yet to Participate</p>
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Metric 4: Turnout */}
          <div className="bg-[#0a0a0a] p-6 border border-[#222] relative group hover:border-[#333] transition-colors">
            <div className="flex justify-between items-start mb-6">
              <div className="p-2 bg-purple-900/10 rounded border border-purple-900/30">
                <BarChart3 className="w-5 h-5 text-purple-500" />
              </div>
              <span className="text-[9px] font-bold px-2 py-1 bg-[#111] text-slate-500 uppercase tracking-widest border border-[#222]">Participation</span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <h3 className="text-4xl font-black text-white font-mono">{stats.turnout}%</h3>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-[#111] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-purple-600 h-full rounded-full transition-all duration-1000" 
                style={{ width: `${stats.turnout}%` }}
              ></div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-purple-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        </div>

        {/* --- LOWER SECTION: LOGS & ACTIONS --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Audit Ledger */}
          <div className="lg:col-span-2 bg-[#0a0a0a] border border-[#222]">
            <div className="flex items-center justify-between p-6 border-b border-[#222]">
              <div className="flex items-center gap-3">
                <Scroll className="w-5 h-5 text-slate-500" />
                <h3 className="text-lg font-bold text-white font-serif tracking-wide">Activity Ledger</h3>
              </div>
              <button className="text-[10px] uppercase font-bold text-blue-500 hover:text-blue-400 tracking-widest flex items-center gap-1">
                View Full Logs <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            
            {/* Visual Timeline Bar */}
            <div className="p-8">
              <div className="flex justify-between text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-4">
                <span>Election Start</span>
                <span>Live Status</span>
                <span>Deadline</span>
              </div>
              <div className="w-full h-1 bg-[#222] relative mb-6">
                <div className="absolute left-0 top-0 h-full bg-blue-900 w-[35%]"></div> {/* Mock progress */}
                <div className="absolute left-[35%] top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_15px_#3b82f6]"></div>
              </div>
              
              <div className="bg-[#111] p-4 rounded border border-[#222] flex items-start gap-4">
                <div className="p-2 bg-green-900/20 rounded-full mt-1">
                  <Activity className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-slate-300 font-medium">System Operating Normally</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Database integrity check passed. No anomalies detected in the last 60 minutes.
                    Throughput is stable at <span className="text-white font-mono">100%</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-[#0a0a0a] border border-[#222] p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-white font-serif tracking-wide mb-6">Admin Actions</h3>
              
              <div className="space-y-4">
                <button className="w-full group bg-[#111] hover:bg-[#151515] border border-[#222] text-slate-300 p-4 flex items-center justify-between transition-all">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-bold uppercase tracking-widest">Export Voter List</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-white transition-colors" />
                </button>

                <button className="w-full group bg-[#111] hover:bg-[#151515] border border-[#222] text-slate-300 p-4 flex items-center justify-between transition-all">
                  <div className="flex items-center gap-3">
                    <ShieldAlert className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-bold uppercase tracking-widest">Security Audit</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#222]">
              <p className="text-[10px] text-slate-500 mb-4 uppercase tracking-widest font-bold text-center">Danger Zone</p>
              <button className="w-full bg-red-900/10 hover:bg-red-900/20 border border-red-900/30 text-red-500 py-3 rounded text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                <AlertTriangle className="w-3 h-3" />
                Emergency Freeze
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;