import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Positions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0a0a1a] font-lexend text-white flex flex-col min-h-screen">
      <header className="sticky top-0 z-20 bg-[#0a0a1a]/80 backdrop-blur-md border-b border-[#ec13ec]/20 px-4 py-4 flex items-center">
        <button onClick={() => navigate('/')} className="flex items-center justify-center p-2 rounded-full hover:bg-[#ec13ec]/10 transition-colors">
          <span className="material-symbols-outlined text-[#ec13ec] text-2xl">arrow_back_ios</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-center flex-1 pr-8">Behaviour Overview</h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 py-6 pb-24">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-1">Position Roles</h2>
          <p className="text-white/60 text-sm leading-relaxed">Select a specific position to view tactical guides and behavioral expectations for USWFC.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Link to="/positions/gk" className="col-span-2 group relative overflow-hidden rounded-2xl border border-[#ec13ec]/30 bg-[#16162d] p-6 flex items-center gap-5 active:scale-[0.97] transition-all shadow-lg shadow-[#ec13ec]/5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#ec13ec]/10 text-[#ec13ec] border border-[#ec13ec]/20">
              <span className="material-symbols-outlined text-4xl">front_hand</span>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white">Goalkeeper</h3>
              <p className="text-[#ec13ec]/80 text-xs font-semibold uppercase tracking-widest mt-1">Shot Stopper & Distributor</p>
            </div>
            <span className="material-symbols-outlined text-[#ec13ec]/40 group-active:translate-x-1 transition-transform">chevron_right</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ec13ec]/5 to-transparent opacity-0 group-active:opacity-100 transition-opacity"></div>
          </Link>

          {[
            { to: "/positions/cb", icon: "shield", title: "Center Back", sub: "Backline Anchor" },
            { to: "/positions/fullback", icon: "swap_calls", title: "Fullback", sub: "Wide Support" },
            { to: "/positions/cdm", icon: "lock", title: "CDM", sub: "Screening Midfielder" },
            { to: "/positions/cm", icon: "settings_input_component", title: "Central Mid (CM)", sub: "Box-to-Box" },
            { to: "/positions/winger", icon: "bolt", title: "Winger", sub: "Creative Edge" },
            { to: "/positions/striker", icon: "ads_click", title: "Striker", sub: "Goal Scorer" }
          ].map((pos, idx) => (
            <Link key={idx} to={pos.to} className="group relative overflow-hidden rounded-2xl border border-[#ec13ec]/20 bg-[#16162d] p-5 flex flex-col gap-3 active:scale-[0.97] transition-all shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#ec13ec]/10 text-[#ec13ec]">
                <span className="material-symbols-outlined text-3xl">{pos.icon}</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{pos.title}</h3>
                <p className="text-white/40 text-[10px] font-medium uppercase mt-1">{pos.sub}</p>
              </div>
              {idx < 2 && (
                <div className="absolute top-4 right-4 text-[#ec13ec]/30">
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </div>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-8 p-4 rounded-xl bg-[#ec13ec]/5 border border-[#ec13ec]/10 flex items-start gap-3">
          <span className="material-symbols-outlined text-[#ec13ec]">info</span>
          <p className="text-xs text-white/50 leading-relaxed">
            These behaviors represent the core tactical identity of USWFC. Each role contains specific movement patterns for defensive, transitional, and offensive phases.
          </p>
        </div>
      </main>

      <nav className="bg-[#16162d] border-t border-white/5 px-4 pb-8 pt-2 sticky bottom-0">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <Link to="/" className="flex flex-col items-center gap-1 p-2 text-white/50 hover:text-[#ec13ec] transition-colors">
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <div className="flex flex-col items-center gap-1 p-2 text-[#ec13ec]">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>strategy</span>
            <span className="text-[10px] font-medium">Tactics</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2 text-white/50 hover:text-[#ec13ec] transition-colors">
            <span className="material-symbols-outlined">group</span>
            <span className="text-[10px] font-medium">Team</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2 text-white/50 hover:text-[#ec13ec] transition-colors">
            <span className="material-symbols-outlined">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Positions;