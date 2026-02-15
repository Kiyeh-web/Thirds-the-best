import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-dark text-gray-100 font-sans">
      <header className="pt-10 pb-6 px-6 flex flex-col items-center justify-center sticky top-0 z-20 bg-background-dark/95 backdrop-blur-sm">
        <div className="h-20 w-20 bg-white rounded-full flex items-center justify-center p-0.5 shadow-xl border-4 border-[#D81B60] mb-4">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden relative">
            <span className="text-[#D81B60] font-extrabold text-xl leading-tight text-center z-10">US<br/>WFC</span>
            <div className="absolute inset-0 border-2 border-[#D81B60] rounded-full opacity-20"></div>
            <div className="absolute top-0 w-full h-[1px] bg-[#D81B60]"></div>
            <div className="absolute bottom-0 w-full h-[1px] bg-[#D81B60]"></div>
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">USWFC 3rd Team</h1>
          <p className="text-sm text-gray-400 font-medium mt-1">Coaching Dashboard</p>
        </div>
      </header>

      <main className="flex-1 px-6 pb-24 overflow-y-auto no-scrollbar space-y-4">
        <Link to="/performance" className="block w-full group relative overflow-hidden bg-surface-dark p-6 rounded-2xl border border-white/10 shadow-lg hover:border-[#D81B60]/50 transition-all duration-300 active:scale-[0.98]">
          <div className="absolute right-0 top-0 h-32 w-32 bg-[#D81B60]/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-[#D81B60]/20 transition-colors"></div>
          <div className="flex items-center space-x-5 relative z-10">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#D81B60] to-pink-700 flex items-center justify-center text-white shadow-lg shadow-[#D81B60]/30">
              <span className="material-symbols-outlined text-3xl">fitness_center</span>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg text-white">Improve Physical Performance</h3>
              <p className="text-xs text-gray-400 mt-1">Fitness drills & conditioning</p>
            </div>
            <span className="material-symbols-outlined text-gray-500 ml-auto group-hover:text-[#D81B60] transition-colors">chevron_right</span>
          </div>
        </Link>

        <Link to="/positions" className="block w-full group relative overflow-hidden bg-surface-dark p-6 rounded-2xl border border-white/10 shadow-lg hover:border-[#D81B60]/50 transition-all duration-300 active:scale-[0.98]">
          <div className="absolute right-0 top-0 h-32 w-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors"></div>
          <div className="flex items-center space-x-5 relative z-10">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <span className="material-symbols-outlined text-3xl">strategy</span>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg text-white">Position-Based Behaviour</h3>
              <p className="text-xs text-gray-400 mt-1">Tactical roles & responsibilities</p>
            </div>
            <span className="material-symbols-outlined text-gray-500 ml-auto group-hover:text-blue-400 transition-colors">chevron_right</span>
          </div>
        </Link>

        <Link to="/philosophy" className="block w-full group relative overflow-hidden bg-surface-dark p-6 rounded-2xl border border-white/10 shadow-lg hover:border-[#D81B60]/50 transition-all duration-300 active:scale-[0.98]">
          <div className="absolute right-0 top-0 h-32 w-32 bg-purple-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-colors"></div>
          <div className="flex items-center space-x-5 relative z-10">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
              <span className="material-symbols-outlined text-3xl">psychology</span>
            </div>
            <div className="text-left">
              <h3 className="font-bold text-lg text-white">Philosophy</h3>
              <p className="text-xs text-gray-400 mt-1">Team values & culture</p>
            </div>
            <span className="material-symbols-outlined text-gray-500 ml-auto group-hover:text-purple-400 transition-colors">chevron_right</span>
          </div>
        </Link>

        <div className="py-2">
          <hr className="border-gray-800/50"/>
        </div>

        <a className="block w-full" href="https://www.bucs.org.uk" target="_blank" rel="noreferrer">
          <div className="bg-gradient-to-r from-gray-800 to-surface-dark p-5 rounded-xl border border-gray-700 flex items-center justify-between hover:border-gray-500 transition-all active:opacity-90">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center">
                <span className="text-black font-black text-xs">BUCS</span>
              </div>
              <div>
                <h3 className="font-bold text-white">BUCS League Table</h3>
                <p className="text-xs text-[#D81B60] font-medium flex items-center mt-0.5">
                  View Standings <span className="material-symbols-outlined text-[14px] ml-1">open_in_new</span>
                </p>
              </div>
            </div>
          </div>
        </a>
      </main>

      <nav className="absolute bottom-0 w-full bg-background-dark/95 backdrop-blur-md border-t border-white/5 pb-6 pt-3 px-6 z-30">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center space-y-1 text-[#D81B60]">
            <span className="material-symbols-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center space-y-1 text-gray-500 hover:text-gray-300 transition-colors">
            <span className="material-symbols-outlined text-2xl">calendar_month</span>
            <span className="text-[10px] font-medium">Schedule</span>
          </button>
          <button className="flex flex-col items-center space-y-1 text-gray-500 hover:text-gray-300 transition-colors">
            <span className="material-symbols-outlined text-2xl">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;