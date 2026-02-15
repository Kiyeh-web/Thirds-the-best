import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Performance: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0f172a] text-slate-900 dark:text-white flex flex-col">
      <header className="pt-12 pb-4 px-6 flex items-center justify-between z-10 sticky top-0 bg-[#F8FAFC]/90 dark:bg-[#0f172a]/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-[#334155] transition">
            <span className="material-symbols-outlined text-slate-800 dark:text-white">arrow_back</span>
          </button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Performance</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">USWFC 3rd Team</p>
          </div>
        </div>
        <div className="relative">
           {/* Placeholder Logo */}
          <div className="w-10 h-10 rounded-full border-2 border-[#D9276E] bg-white flex items-center justify-center text-[#D9276E] font-bold text-xs">USWFC</div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#F8FAFC] dark:border-[#0f172a]"></div>
        </div>
      </header>

      <main className="flex-1 px-5 space-y-6 overflow-y-auto pb-20">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white leading-tight">Improve Your <br/><span className="text-[#D9276E]">Physical Performance</span></h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Select a training module to begin your workout.</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Link to="/performance/strength" className="group relative flex items-center p-6 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-100 dark:border-[#334155] shadow-sm hover:shadow-lg hover:border-[#D9276E]/50 dark:hover:border-[#D9276E]/50 transition-all duration-300 w-full text-left overflow-hidden h-32">
            <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-[#D9276E]/10 to-transparent"></div>
            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-[#D9276E]/10 flex items-center justify-center mr-5 group-hover:bg-[#D9276E] group-hover:text-white transition-colors duration-300">
              <span className="material-symbols-outlined text-4xl text-[#D9276E] group-hover:text-white transition-colors">fitness_center</span>
            </div>
            <div className="flex-1 z-10">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Strength Training</h3>
              <p className="text-xs font-semibold text-[#D9276E] uppercase tracking-wide">Home & Gym Programmes</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-[#D9276E] group-hover:translate-x-1 transition-all">chevron_right</span>
          </Link>

          <Link to="/performance/running" className="group relative flex items-center p-6 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-100 dark:border-[#334155] shadow-sm hover:shadow-lg hover:border-[#D9276E]/50 dark:hover:border-[#D9276E]/50 transition-all duration-300 w-full text-left overflow-hidden">
            <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#D9276E]/10 to-transparent"></div>
            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#D9276E]/10 flex items-center justify-center mr-5 group-hover:bg-[#D9276E] group-hover:text-white transition-colors duration-300">
              <span className="material-symbols-outlined text-3xl text-[#D9276E] group-hover:text-white transition-colors">directions_run</span>
            </div>
            <div className="flex-1 z-10">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Runs</h3>
              <p className="text-xs font-semibold text-[#D9276E] uppercase tracking-wide">Endurance & Sprints</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-[#D9276E] group-hover:translate-x-1 transition-all">chevron_right</span>
          </Link>

          <Link to="/performance/abs" className="group relative flex items-center p-6 rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-100 dark:border-[#334155] shadow-sm hover:shadow-lg hover:border-[#D9276E]/50 dark:hover:border-[#D9276E]/50 transition-all duration-300 w-full text-left overflow-hidden">
            <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#D9276E]/10 to-transparent"></div>
            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#D9276E]/10 flex items-center justify-center mr-5 group-hover:bg-[#D9276E] group-hover:text-white transition-colors duration-300">
              <span className="material-symbols-outlined text-3xl text-[#D9276E] group-hover:text-white transition-colors">accessibility_new</span>
            </div>
            <div className="flex-1 z-10">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Abs & Core</h3>
              <p className="text-xs font-semibold text-[#D9276E] uppercase tracking-wide">Stability Focus</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 group-hover:text-[#D9276E] group-hover:translate-x-1 transition-all">chevron_right</span>
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1e293b] to-slate-900 border border-slate-800 text-white mt-4">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-[#4C6EF5] text-3xl shrink-0">info</span>
            <div>
              <h4 className="font-bold text-sm mb-2">Coach's Note</h4>
              <p className="text-xs text-slate-300 leading-relaxed">Aim to complete at least one session per week of: Strength Training, Running, Abs & Core. Ideally, try to complete two sessions per week of each. If you have any questions or need help tailoring the programme to your individual needs, feel free to get in touch.</p>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 w-full max-w-md bg-white dark:bg-[#0f172a] border-t border-slate-200 dark:border-[#334155] pb-6 pt-3 px-6 flex justify-between items-center z-20">
        <Link to="/" className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-[#D9276E] dark:hover:text-[#D9276E] transition">
          <span className="material-symbols-outlined text-2xl">home</span>
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <div className="flex flex-col items-center gap-1 text-[#D9276E]">
          <span className="material-symbols-outlined text-2xl">fitness_center</span>
          <span className="text-[10px] font-medium">Train</span>
        </div>
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#D9276E] text-white w-14 h-14 rounded-full shadow-lg shadow-[#D9276E]/40 flex items-center justify-center border-4 border-[#F8FAFC] dark:border-[#0f172a]">
          <span className="material-symbols-outlined text-2xl">play_arrow</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-[#D9276E] dark:hover:text-[#D9276E] transition">
          <span className="material-symbols-outlined text-2xl">calendar_today</span>
          <span className="text-[10px] font-medium">Schedule</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-[#D9276E] dark:hover:text-[#D9276E] transition">
          <span className="material-symbols-outlined text-2xl">person</span>
          <span className="text-[10px] font-medium">Profile</span>
        </div>
      </nav>
    </div>
  );
};

export default Performance;