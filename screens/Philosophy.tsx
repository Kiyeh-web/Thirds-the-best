import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const PhilosophyMenu: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f5f5f5] dark:bg-[#0a0a0a] font-sans text-gray-900 dark:text-gray-100 min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-[#f5f5f5]/90 dark:bg-[#0a0a0a]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            <span className="material-icons-round text-2xl">arrow_back</span>
          </button>
          <h1 className="text-lg font-semibold tracking-tight">Philosophy & Principles</h1>
        </div>
      </nav>

      <main className="pt-14 pb-24 max-w-md mx-auto relative px-5 space-y-4">
        <div className="relative w-full h-56 overflow-hidden mb-6 rounded-b-2xl -mx-5 mt-0">
             <div className="absolute inset-0 bg-gradient-to-t from-[#f5f5f5] dark:from-[#0a0a0a] via-transparent to-transparent z-10"></div>
             <img alt="Team Huddle" className="w-full h-full object-cover object-center opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_vQKmLOUEHNDjXDs790R8rsP8EFFMLY7l6_VdMr5CnSxFpXMxBGfVzCxvw2W3XkmqmUN5kxA_1BrWw1_-QSBkutSZkfEI84g4z0GQoVpN5wUtO9dmBMMRYUub-4lCaZ2M5_rVaD8FDu6Rp7ZdJAkz2YHaTvnz_UJPbHcBUgwXk0H9g3cuzAwOPKgHG2V7lKfpGA07zvRPoox5h2deh7q8sxt8TxtGMg-AAuA11CMWQE8t0-1ceejFwbqfXTtc35ACyE0DaHK-1GC_" />
             <div className="absolute bottom-2 left-5 z-20">
                <div className="inline-flex items-center space-x-2 bg-[#d6246f]/20 backdrop-blur-sm border border-[#d6246f]/30 rounded-full px-3 py-1 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#d6246f]"></span>
                    <span className="text-xs font-medium text-white tracking-wider uppercase">USWFC 3rd Team</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white drop-shadow-md leading-tight">Identity &<br/>Execution</h2>
            </div>
        </div>

        <Link to="/philosophy/tactics" className="group block relative overflow-hidden rounded-2xl bg-white dark:bg-[#0f172a] border border-gray-200 dark:border-slate-800 p-6 text-left shadow-sm hover:shadow-md hover:border-[#d6246f]/50 transition-all duration-300">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-[#d6246f]">sports_score</span>
            </div>
            <div className="relative z-10 flex items-center justify-between">
                <div>
                    <span className="text-xs font-bold text-[#d6246f] uppercase tracking-wider mb-1 block">01</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Attacking & Defending Principles</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">Possession, penetration, pressing, structure</p>
                </div>
                 <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-[#d6246f] group-hover:text-white transition-colors">
                    <span className="material-icons-round text-xl">arrow_forward</span>
                </div>
            </div>
        </Link>

        <Link to="/philosophy/text" className="group block relative overflow-hidden rounded-2xl bg-white dark:bg-[#0f172a] border border-gray-200 dark:border-slate-800 p-6 text-left shadow-sm hover:shadow-md hover:border-[#d6246f]/50 transition-all duration-300">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-6xl text-[#d6246f]">lightbulb</span>
            </div>
             <div className="relative z-10 flex items-center justify-between">
                <div>
                    <span className="text-xs font-bold text-[#d6246f] uppercase tracking-wider mb-1 block">02</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Philosophy</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">Team DNA and Game Development</p>
                </div>
                 <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-[#d6246f] group-hover:text-white transition-colors">
                    <span className="material-icons-round text-xl">arrow_forward</span>
                </div>
            </div>
        </Link>
      </main>
    </div>
  );
};

export const Tactics: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#0B1120] text-gray-100 font-sans antialiased min-h-screen">
             <header className="fixed top-0 w-full z-50 bg-[#0f172a]/95 backdrop-blur-md border-b border-gray-800 pt-12 pb-4 px-6">
                <div className="flex items-center justify-between max-w-md mx-auto">
                    <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full text-gray-400 hover:text-white transition-colors">
                        <span className="material-symbols-outlined">arrow_back_ios_new</span>
                    </button>
                    <h1 className="text-xl font-bold tracking-tight text-white uppercase font-display tracking-widest text-center flex-1">Tactical Principles</h1>
                    <div className="w-10"></div>
                </div>
            </header>
            <main className="pt-32 pb-32 px-4 space-y-6 max-w-md mx-auto">
                 
                 {/* ATTACKING PRINCIPLES */}
                 <details className="group bg-[#162032] rounded-2xl overflow-hidden shadow-xl border border-gray-800" open>
                    <summary className="flex items-center justify-between p-5 cursor-pointer bg-[#0f172a] group-open:bg-[#ec4899] group-open:text-white transition-colors duration-300 list-none select-none">
                        <h2 className="text-lg font-display uppercase tracking-widest font-bold">Attacking Principles</h2>
                        <span className="material-symbols-outlined transform group-open:rotate-180 transition-transform duration-300">expand_more</span>
                    </summary>
                     <div className="p-5 space-y-8 bg-[#0B1120]/50 text-sm">
                        
                        {/* 1. PRINCIPLES OF PLAY */}
                        <section className="space-y-3">
                             <div className="flex items-center gap-2 border-l-4 border-[#2dd4bf] pl-3 py-1">
                                <h3 className="text-sm font-bold text-[#2dd4bf] uppercase tracking-wider">1. Attacking Principles of Play</h3>
                            </div>
                            <ul className="space-y-3 text-gray-300">
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Creating Space</strong>The foundation of every attack; moving to open up passing lanes.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Passing and Support</strong>Always providing at least two options for the player on the ball.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Movement and Mobility</strong>Constant rotation and running to unbalance the opposition.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Penetration</strong>Playing the ball through or behind the defensive line.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Creativity</strong>Encouraging individual flair and unpredictable play in the final third.</li>
                            </ul>
                        </section>

                        {/* 2. CREATE SPACE */}
                        <section className="space-y-3">
                             <div className="flex items-center gap-2 border-l-4 border-[#2dd4bf] pl-3 py-1">
                                <h3 className="text-sm font-bold text-[#2dd4bf] uppercase tracking-wider">2. Create Space</h3>
                            </div>
                            <ul className="space-y-3 text-gray-300">
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Footwork Patterns</strong>Use crossovers, side steps, and explosive sprints to lose your marker.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Body Shape</strong>Maintain an "open body shape" (half-turn) to see the ball and the target simultaneously.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">First Touch</strong>Your first touch must have a purpose—either to protect the ball or move into space.</li>
                                <li className="leading-relaxed">
                                    <strong className="text-white block mb-1">Length, Width & Depth</strong>
                                    <ul className="list-disc pl-5 space-y-1 text-gray-400 mt-1">
                                        <li><span className="text-gray-300 font-medium">Length:</span> Stretching the pitch vertically.</li>
                                        <li><span className="text-gray-300 font-medium">Width:</span> Using the full width of the touchlines to spread defenders.</li>
                                        <li><span className="text-gray-300 font-medium">Depth:</span> Providing support options behind the ball.</li>
                                    </ul>
                                </li>
                            </ul>
                        </section>

                        {/* 3. EXPLOIT SPACE */}
                         <section className="space-y-3">
                             <div className="flex items-center gap-2 border-l-4 border-[#2dd4bf] pl-3 py-1">
                                <h3 className="text-sm font-bold text-[#2dd4bf] uppercase tracking-wider">3. Exploit Space</h3>
                            </div>
                            <ul className="space-y-3 text-gray-300">
                                <li className="leading-relaxed"><strong className="text-white block mb-1">First Touch Direction</strong>Always touch the ball away from pressure and into the space you want to attack.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Passing Opportunities</strong>Look for the "killer pass" or the simplest way to maintain momentum.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Turning Opportunities</strong>If you have space, always turn to face the opposition's goal.</li>
                                <li className="leading-relaxed"><strong className="text-white block mb-1">Dribbling to Penetrate</strong>Be direct; use your pace and skill to drive at the heart of the defense.</li>
                            </ul>
                        </section>
                     </div>
                 </details>

                 {/* DEFENDING PRINCIPLES */}
                 <details className="group bg-[#162032] rounded-2xl overflow-hidden shadow-xl border border-gray-800">
                    <summary className="flex items-center justify-between p-5 cursor-pointer bg-[#0f172a] group-open:bg-[#ec4899] group-open:text-white transition-colors duration-300 list-none select-none">
                        <h2 className="text-lg font-display uppercase tracking-widest font-bold">Defending Principles</h2>
                        <span className="material-symbols-outlined transform group-open:rotate-180 transition-transform duration-300">expand_more</span>
                    </summary>
                     <div className="p-5 space-y-8 bg-[#0B1120]/50 text-sm">
                         
                         {/* 1. CORE PRINCIPLES */}
                         <section className="space-y-3">
                            <div className="flex items-center gap-2 border-l-4 border-[#2dd4bf] pl-3 py-1">
                                <h3 className="text-sm font-bold text-[#2dd4bf] uppercase tracking-wider">1. Core Principles of Defence</h3>
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                                {[
                                    {title: "Pressing", text: "Closing down the ball carrier to force a mistake or a long ball."},
                                    {title: "Delay and Recover", text: "Slowing down the attacker to allow teammates to get back into position."},
                                    {title: "Compactness", text: "Keeping small gaps between players to prevent through-balls."},
                                    {title: "Cover and Balance", text: "Supporting the pressing player and balancing the far side of the pitch."},
                                    {title: "Restraint and Control", text: "Staying disciplined; do not \"dive in\" unless you are certain to win the ball."}
                                ].map((item, i) => (
                                    <div key={i} className="bg-[#1e293b] p-3 rounded-lg border border-gray-700/50">
                                        <h4 className="text-white font-bold text-xs uppercase mb-1 tracking-wide">{item.title}</h4>
                                        <p className="text-gray-400 leading-snug">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                         </section>

                         {/* 2. TRANSITION TO DEFENCE */}
                         <section className="space-y-3">
                            <div className="flex items-center gap-2 border-l-4 border-[#2dd4bf] pl-3 py-1">
                                <h3 className="text-sm font-bold text-[#2dd4bf] uppercase tracking-wider">2. Transition to Defence</h3>
                            </div>
                            <div className="space-y-4 text-gray-300">
                                <div>
                                    <h4 className="text-white font-bold text-xs uppercase mb-2 tracking-wide border-b border-gray-700 pb-1">4 Key Things to Remember</h4>
                                    <ul className="space-y-2">
                                        <li><strong className="text-white">Reaction Time:</strong> The first 3-5 seconds after losing the ball are critical.</li>
                                        <li><strong className="text-white">Pressure:</strong> Immediate pressure on the ball carrier.</li>
                                        <li><strong className="text-white">Intensity:</strong> Sprinting to recover your defensive shape.</li>
                                        <li><strong className="text-white">Tackling:</strong> Winning the ball back cleanly or forcing a foul.</li>
                                    </ul>
                                </div>
                                <div>
                                     <h4 className="text-white font-bold text-xs uppercase mb-2 tracking-wide border-b border-gray-700 pb-1">What to do in Transition</h4>
                                     <p className="leading-relaxed">If the immediate press fails, drop back into a "compact and tidy" shape.</p>
                                </div>
                            </div>
                         </section>

                         {/* 3. TRIGGERS */}
                         <section className="space-y-3">
                            <div className="flex items-center gap-2 border-l-4 border-[#2dd4bf] pl-3 py-1">
                                <h3 className="text-sm font-bold text-[#2dd4bf] uppercase tracking-wider">3. When Should I Press? (Triggers)</h3>
                            </div>
                            <ul className="space-y-2">
                                {[
                                    "Close proximity: When you are near enough to influence the attacker immediately.",
                                    "Bad Touch: The moment the attacker loses control of the ball.",
                                    "Player Turns Back: When the attacker faces their own goal.",
                                    "1v1 Situation: When you have backup and can force the winger wide.",
                                    "Slow/Weak Pass: When the opposition plays a pass with low speed or poor accuracy."
                                ].map((trigger, i) => {
                                    const [title, desc] = trigger.split(": ");
                                    return (
                                        <li key={i} className="flex items-start gap-2 bg-[#1e293b]/50 p-2 rounded border border-gray-800">
                                            <span className="material-symbols-outlined text-[#ec4899] text-sm mt-0.5">bolt</span>
                                            <span className="text-gray-300 text-sm"><strong className="text-white">{title}:</strong> {desc}</span>
                                        </li>
                                    )
                                })}
                            </ul>
                         </section>
                     </div>
                 </details>
            </main>
        </div>
    )
}

export const PhilosophyText: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#0f172a] font-sans text-white min-h-screen antialiased selection:bg-[#d6246f] selection:text-white">
            <nav className="fixed top-0 w-full z-50 bg-[#0f172a]/90 backdrop-blur-xl border-b border-white/5 pt-6 pb-2">
                <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
                    <button onClick={() => navigate(-1)} className="flex items-center text-[#d6246f] active:opacity-50 transition-opacity">
                        <span className="material-icons-round text-3xl">chevron_left</span>
                        <span className="text-lg -ml-1">Overview</span>
                    </button>
                    <h1 className="text-[17px] font-semibold tracking-tight text-white absolute left-1/2 -translate-x-1/2">Philosophy</h1>
                </div>
            </nav>
            <main className="pt-28 pb-32 max-w-md mx-auto px-7">
                <header className="mb-12">
                    <h1 className="text-4xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">Game Development Philosophy</h1>
                    <div className="w-12 h-1 bg-[#d6246f] mb-8"></div>
                    <p className="text-[#9ca3af] text-lg italic">A blueprint for technical excellence and tactical intelligence for the USWFC 3rd Team.</p>
                </header>
                 
                 <div className="space-y-12">
                     <section>
                        <p className="text-white/90 text-[17px] mb-8 leading-relaxed">
                            Welcome to our team's evolving football philosophy! This guide outlines how we intend to play, how we train, and the independent mindset required from every player on the pitch.
                        </p>
                        <h2 className="text-2xl font-bold text-[#d6246f] tracking-tight mb-4 uppercase">Our Core Vision: Combination Play</h2>
                        <p className="text-[#9ca3af] text-[17px] leading-relaxed">
                            We are moving away from a "Sunday league" style of purely vertical, straight-ahead football. Instead, our goal is to become a collective, organized team that excels in combination play. This style relies on controlling the ball, changing directions frequently, and building the trust and confidence necessary to play out of pressure. We believe that by touching the ball more often and playing shorter, more technical passes, we create more dangerous attacking possibilities.
                        </p>
                     </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#d6246f] tracking-tight mb-6 uppercase">Tactical Pillars on the Pitch</h2>
                        <p className="text-[#9ca3af] text-[17px] mb-6">To implement this philosophy, we focus on several key tactical concepts:</p>
                        <div className="space-y-8">
                            {[
                                {title: "The Power of Triangles", text: "Football is most efficient when played in triangles; you should always aim to provide at least two passing options for the player on the ball to ensure we can progress."},
                                {title: "Strategic Fullbacks", text: "When we are in possession, our fullbacks take on a midfield role, helping to circulate the ball and supporting the wingers."},
                                {title: "Dynamic Rotation", text: "Our positioning is not fixed; if a teammate moves out of their area to dribble or attack, another player must be aware enough to rotate and cover that space so we never leave ourselves vulnerable."},
                                {title: "Proactive Defending", text: "When we lose the ball, we press hard immediately. If we don’t recover it, we drop into a compact, tidy shape, being careful not to \"dive in\" and instead waiting for cues like a poor touch to tackle."}
                            ].map((p, i) => (
                                 <div key={i} className="pl-4 border-l-2 border-[#d6246f]/30">
                                    <h3 className="text-white font-bold text-lg mb-2">{p.title}</h3>
                                    <p className="text-[#9ca3af] text-[16px] leading-relaxed">{p.text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                         <h2 className="text-2xl font-bold text-[#d6246f] tracking-tight mb-6 uppercase">The Role of the Player: Ownership and Awareness</h2>
                         <p className="text-[#9ca3af] text-[17px] mb-6">You are the captains on the pitch, and the success of this philosophy depends on your ability to make independent decisions without waiting for instructions from the sideline.</p>
                          <div className="space-y-6">
                            {[
                                {title: "Scanning and Awareness", text: "You must constantly scan your surroundings before the ball arrives. This allows you to play with one or two touches and move the ball quickly before the opposition can react."},
                                {title: "Communication", text: "Talk to your teammates constantly, especially when someone is nervous or out of position, to reassure them and direct the flow of the game."},
                                {title: "The \"Why\" Factor", text: "We want you to be convinced of our purpose; if a drill or tactic doesn’t make sense, always ask \"why\" so we can reflect and shape our style together."}
                            ].map((p, i) => (
                                 <div key={i} className="bg-[#1e293b]/50 p-4 rounded-xl border border-white/5">
                                    <h3 className="text-white font-bold text-base mb-2 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[#d6246f] text-sm">check_circle</span>
                                        {p.title}
                                    </h3>
                                    <p className="text-[#9ca3af] text-[15px] leading-relaxed">{p.text}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="bg-gradient-to-br from-[#d6246f]/10 to-transparent p-6 rounded-2xl border border-[#d6246f]/20">
                         <h2 className="text-xl font-bold text-white tracking-tight mb-4 uppercase flex items-center gap-2">
                            <span className="material-symbols-outlined text-[#d6246f]">trending_up</span>
                            Growth Through Practice
                        </h2>
                         <p className="text-[#9ca3af] text-[16px] leading-relaxed mb-4">
                            Learning this style requires repetition. Our training drills—such as "1-2" passing patterns and movement into space—are designed to be reflected exactly in match situations. Do not fear making mistakes while trying these new techniques; they are a necessary part of the learning process. It is your responsibility to take what we learn in training and have the courage to apply it during the match, regardless of the score.
                        </p>
                        <p className="text-white font-bold text-lg text-center mt-6">Let's work together to make this philosophy ours!</p>
                    </section>
                </div>
            </main>
        </div>
    )
}