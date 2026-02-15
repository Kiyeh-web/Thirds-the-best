import React from 'react';
import { useNavigate } from 'react-router-dom';

// --- Shared Components ---
const SectionHeader: React.FC<{ icon: string; title: string; colorClass: string }> = ({ icon, title, colorClass }) => (
    <div className={`flex items-center gap-2 mb-3 pb-2 border-b ${colorClass} bg-opacity-20`}>
        <span className={`material-icons ${colorClass.replace('border-', 'text-')}`}>{icon}</span>
        <h2 className="text-lg font-display font-bold uppercase tracking-wide text-gray-800 dark:text-gray-100">{title}</h2>
    </div>
);

const Point: React.FC<{ text: string }> = ({ text }) => (
    <li className="flex items-start gap-3 mb-2">
        <span className="material-icons text-green-500 text-sm mt-1">check_circle</span>
        <span className="text-sm text-gray-600 dark:text-gray-300 leading-snug">{text}</span>
    </li>
);

// --- Goalkeeper ---
export const Goalkeeper: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#F3F4F6] dark:bg-[#0F172A] min-h-screen font-roboto pb-24">
             <header className="relative z-10 px-6 pt-10 pb-6 text-center bg-white dark:bg-[#1E293B] shadow-sm">
                <button onClick={() => navigate('/positions')} className="absolute left-4 top-10 p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                    <span className="material-icons">arrow_back</span>
                </button>
                <h1 className="text-3xl font-display font-bold uppercase tracking-wide text-gray-900 dark:text-white mb-1 leading-none">
                    <span className="text-[#E91E63]">Goalkeeper</span> (GK)
                </h1>
                <div className="inline-block bg-[#FFC107] text-black px-4 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider transform -skew-x-12 shadow-lg mt-2">
                    The Modern Sweeper Keeper
                </div>
            </header>
            <main className="flex-1 px-4 space-y-5 pt-6">
                
                {/* 1. Positioning */}
                <div className="bg-white dark:bg-[#1E293B] p-5 rounded-xl shadow-sm border-l-4 border-indigo-500">
                    <SectionHeader icon="my_location" title="Positioning" colorClass="border-indigo-500" />
                    <ul className="space-y-2">
                        <Point text="The Arc: Follow the imaginary semi-circle between the posts. Move in relation to the ball." />
                        <Point text="High Starting Spot: If defense pushes up, you push up to the edge of the box (Sweeper Keeper)." />
                        <Point text="Angle Play: Step off your line towards the ball to narrow the striker's shooting angle." />
                    </ul>
                </div>

                {/* 2. When team doesn't have the ball */}
                <div className="bg-white dark:bg-[#1E293B] p-5 rounded-xl shadow-sm border-l-4 border-red-500">
                    <SectionHeader icon="gpp_bad" title="When team doesn't have ball" colorClass="border-red-500" />
                    <ul className="space-y-2">
                        <Point text="Set Position: Feet shoulder-width apart, knees bent, weight on balls of feet, hands ready." />
                        <Point text="Vigilance: Stay switched on even if the ball is in the other half." />
                        <Point text="Organize Early: Shout instructions to defenders BEFORE the opponent attacks." />
                    </ul>
                </div>

                {/* 3. Tactics (Grouped) */}
                <div className="bg-white dark:bg-[#1E293B] p-5 rounded-xl shadow-sm border-l-4 border-[#E91E63]">
                    <SectionHeader icon="psychology" title="Tactics" colorClass="border-[#E91E63]" />
                    
                    <div className="mb-4 pb-3 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                        <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider mb-2">Decision Making</h3>
                        <ul className="space-y-1">
                            <Point text="Risk vs Reward: Don't play short if under heavy pressure. When in doubt, clear it long/wide." />
                            <Point text="Coming Out: Only leave the line for through balls if you are 100% sure you get there first." />
                        </ul>
                    </div>

                    <div className="mb-4 pb-3 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                         <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider mb-2">Organising the Defense</h3>
                        <ul className="space-y-1">
                            <Point text="Commanding: Use loud, short keywords: 'Keeper's!', 'Away!', 'Push Up!', 'Drop!'." />
                            <Point text="Set Pieces: Assign markers and set the wall immediately." />
                        </ul>
                    </div>

                    <div className="mb-4 pb-3 border-b border-gray-100 dark:border-gray-700 last:border-0 last:pb-0">
                         <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider mb-2">Distribution</h3>
                        <ul className="space-y-1">
                            <Point text="Quick Transitions: Can you release a winger with a quick throw immediately after a save?" />
                            <Point text="Back Passes: Always offer an angle to receive back passes from defenders." />
                        </ul>
                    </div>

                     <div className="last:border-0 last:pb-0">
                         <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider mb-2">Shot Stopping</h3>
                        <ul className="space-y-1">
                            <Point text="W-Shape: Thumbs together behind the ball for high shots." />
                            <Point text="Technique: Attack the ball forward. Don't dive backwards into the goal." />
                        </ul>
                    </div>
                </div>

                {/* 4. Golden Rules */}
                <div className="bg-amber-50 dark:bg-amber-900/20 p-5 rounded-xl border border-amber-200 dark:border-amber-700/30">
                     <div className="flex items-center gap-2 mb-3">
                        <span className="material-icons text-amber-500">emoji_events</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide text-amber-800 dark:text-amber-100">Golden Rules</h2>
                    </div>
                    <ul className="space-y-2">
                        <li className="flex gap-2 text-sm text-amber-900 dark:text-amber-100 leading-snug"><span className="font-bold text-amber-600">01.</span> Protect your near post first.</li>
                        <li className="flex gap-2 text-sm text-amber-900 dark:text-amber-100 leading-snug"><span className="font-bold text-amber-600">02.</span> Communicate LOUD and EARLY.</li>
                        <li className="flex gap-2 text-sm text-amber-900 dark:text-amber-100 leading-snug"><span className="font-bold text-amber-600">03.</span> Short memory: Forget mistakes instantly. Play the next ball.</li>
                        <li className="flex gap-2 text-sm text-amber-900 dark:text-amber-100 leading-snug"><span className="font-bold text-amber-600">04.</span> Safety First: If you can't catch it, parry it wide (never back into the danger zone).</li>
                    </ul>
                </div>
            </main>
        </div>
    )
}

// --- Center Back ---
export const CenterBack: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#f0f4f8] dark:bg-[#121212] font-roboto min-h-screen pb-24">
             <header className="bg-[#1a237e] sticky top-0 z-50 shadow-lg px-4 py-4 flex items-center justify-between">
                <button onClick={() => navigate('/positions')} className="text-white p-2 rounded-full hover:bg-white/10 transition-colors">
                    <span className="material-icons">arrow_back</span>
                </button>
                <h1 className="text-white font-display font-bold text-xl tracking-wider uppercase">Center Back (CB)</h1>
                <div className="w-10"></div>
            </header>
            <main className="p-4 space-y-5 max-w-lg mx-auto">
                 
                 {/* Intro */}
                 <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-xl shadow-sm">
                    <p className="text-sm italic text-gray-600 dark:text-gray-300 leading-relaxed">
                        The rock of the defense. A CB is responsible for maintaining the defensive line, winning physical battles, and organizing the team from the back.
                    </p>
                 </div>

                 {/* Positioning */}
                 <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-xl shadow-sm border-l-4 border-indigo-600">
                    <SectionHeader icon="my_location" title="Positioning" colorClass="border-indigo-600" />
                    <ul className="space-y-2">
                        <Point text="Hold the Defensive Line: Maintain a disciplined height with your partner." />
                        <Point text="Cover the Fullbacks: Be ready to slide across and cover the space behind fullbacks when they join the attack." />
                        <Point text="Awareness: Maintain good awareness of the strikers' movements and drop back when necessary to prevent long balls behind." />
                    </ul>
                    <div className="mt-3 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-800 text-center">
                        <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase">“Stay in the center!” and “Communicate constantly!”</p>
                    </div>
                </div>

                {/* Defensive Tips */}
                <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-xl shadow-sm border-l-4 border-red-600">
                    <SectionHeader icon="shield" title="Defensive Tips" colorClass="border-red-600" />
                    <ul className="space-y-2">
                         <Point text="Strong Tackles: Be decisive and firm in 1v1 challenges." />
                         <Point text="Aerial Dominance: Win your headers on crosses and long goal kicks." />
                         <Point text="Shot Blocking: Throw yourself in the way of shots inside the penalty area." />
                    </ul>
                </div>

                {/* With the Ball */}
                <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-xl shadow-sm border-l-4 border-blue-500">
                    <SectionHeader icon="sports_soccer" title="With the Ball" colorClass="border-blue-500" />
                    <ul className="space-y-2">
                        <Point text="Play to Midfielders: Look for the CDM or CMs to start the build-up." />
                        <Point text="Clear Danger: If under heavy pressure, play long balls or clear the ball into the stands; do not take risks in the center." />
                        <Point text="Stay Calm: Maintain composure when receiving the ball from the goalkeeper." />
                    </ul>
                </div>

                {/* Awareness & Leadership */}
                 <div className="bg-white dark:bg-[#1e1e1e] p-5 rounded-xl shadow-sm border-l-4 border-amber-500">
                    <SectionHeader icon="visibility" title="Awareness & Leadership" colorClass="border-amber-500" />
                    <ul className="space-y-2">
                        <Point text="Be Aggressive: Set the tone for the team's intensity." />
                        <Point text="Get in the Game: Be there to support CMs to build the game (be a passing option)." />
                        <Point text="Constant Communication: You must be the loudest player on the pitch." />
                         <Point text="Track Opponents: Don't let strikers turn; stay tight but don't get rolled." />
                        <Point text="Organize: Lead the defensive line and organize your teammates' positions." />
                    </ul>
                     <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-100 dark:border-amber-800 text-center">
                        <p className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase">“Organize the defense!”</p>
                    </div>
                </div>

                {/* Mentality */}
                <div className="bg-slate-800 text-white p-5 rounded-xl shadow-lg">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                        <span className="material-icons text-[#E91E63]">psychology</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide">Mentality</h2>
                    </div>
                    <ul className="space-y-2">
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Aggression & Focus: Stay mentally locked in for the full 90 minutes.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Vocal Leadership: Lead by example and by instruction.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Calm Under Pressure: Be the cooling influence when the opposition is pressing hard.</span>
                        </li>
                    </ul>
                </div>

            </main>
        </div>
    )
}

// --- Fullback ---
export const Fullback: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#F3F4F6] dark:bg-[#0F172A] text-gray-900 dark:text-gray-100 font-roboto min-h-screen pb-24">
            <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 px-4 py-3 flex items-center justify-between shadow-sm">
                <button onClick={() => navigate('/positions')} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300">
                    <span className="material-icons">arrow_back</span>
                </button>
                <h1 className="text-xl font-display font-bold text-center tracking-wider text-[#E91E63] uppercase">FULLBACK (LB/RB)</h1>
                <div className="w-10"></div>
            </header>
            <main className="p-4 space-y-6">

                {/* With the ball */}
                <div className="bg-white dark:bg-[#1E293B] rounded-xl p-5 shadow-md border-l-4 border-blue-500">
                    <SectionHeader icon="sports_soccer" title="With the ball" colorClass="border-blue-500" />
                    <ul className="space-y-3">
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-blue-600 dark:text-blue-400">First Control & Decision</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Open your body to receive the ball, ensure your first touch is forward or wide to create space. Scan the field, decide on your move, and then act.</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-blue-600 dark:text-blue-400">Passing Options</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Prioritize finding the Winger or Central Midfielder. If pressured, reset the play by passing back to the Central Defender.</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-blue-600 dark:text-blue-400">Dribbling</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Drive forward into open space when available. Look to overlap the winger and always attack the defender's lead foot to beat them.</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-blue-600 dark:text-blue-400">Crossing</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Cross early if you see the striker is free. Low, driven crosses are often safer and more effective. Always look up before crossing—DON'T CROSS BLINDLY!</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-blue-600 dark:text-blue-400">Combination Play</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Execute overlaps with the winger or underlaps if the winger stays wide. Use quick "1-2" passing patterns near the sideline. Always support the CMs.</span>
                         </li>
                    </ul>
                </div>

                {/* Without the ball */}
                <div className="bg-white dark:bg-[#1E293B] rounded-xl p-5 shadow-md border-l-4 border-slate-600 dark:border-slate-400">
                    <SectionHeader icon="gpp_good" title="Without the ball" colorClass="border-slate-500" />
                    <ul className="space-y-3">
                        <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-slate-700 dark:text-slate-300">Defensive Positioning</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Stay positioned between the goal and the sideline. Maintain a correct distance from your Center Back—do not tuck in too much if the ball is on the far side of the pitch.</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-slate-700 dark:text-slate-300">Defending the Winger</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Jockey the attacker by staying on your toes; do not "dive in" for the tackle. Force the attacker wide toward the sideline and prioritize blocking the cross over a risky tackle.</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-slate-700 dark:text-slate-300">Tracking & Recovery</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Follow your winger to the very end of their run. Sprint back immediately after your team loses the ball to recover goalside.</span>
                         </li>
                         <li className="flex flex-col gap-1">
                            <span className="font-bold text-sm text-slate-700 dark:text-slate-300">Supporting the Attack (Off-ball)</span>
                            <span className="text-sm text-gray-600 dark:text-gray-300">Make overlapping runs when the winger cuts inside. Stay firm and disciplined if the Center Back drops back, and always balance the movement of the other fullback.</span>
                         </li>
                    </ul>
                </div>

                {/* Coach Recommends */}
                <div className="bg-gradient-to-br from-[#E91E63] to-pink-700 rounded-xl p-5 shadow-lg text-white">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                        <span className="material-icons text-white">psychology</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide">Coach Recommends</h2>
                    </div>
                    <ul className="space-y-2">
                        <li className="flex gap-2 text-sm leading-snug">
                            <span className="material-icons text-xs mt-1">star</span>
                            <span><strong className="text-white/90">WITH THE BALL:</strong> Stay calm, keep your head up, and be a constant support for the attack.</span>
                        </li>
                        <li className="flex gap-2 text-sm leading-snug">
                            <span className="material-icons text-xs mt-1">star</span>
                            <span><strong className="text-white/90">WITHOUT THE BALL:</strong> Focus on your positioning first and prioritize protecting your wing at all costs.</span>
                        </li>
                    </ul>
                </div>

            </main>
        </div>
    )
}

// --- CDM ---
export const CDM: React.FC = () => {
    const navigate = useNavigate();
    return (
         <div className="bg-[#f5f7fa] dark:bg-[#0f172a] text-[#334155] dark:text-[#e2e8f0] font-roboto min-h-screen pb-24">
             <header className="bg-[#1a237e] pt-10 pb-6 px-4 rounded-b-3xl shadow-lg relative overflow-hidden z-10">
                 <button onClick={() => navigate('/positions')} className="absolute left-4 top-10 text-white p-2 hover:bg-white/10 rounded-full transition-colors">
                    <span className="material-icons">arrow_back</span>
                </button>
                <div className="relative z-10 text-center mt-2">
                    <h1 className="font-display font-bold text-3xl text-white uppercase tracking-wider leading-none">The #6 (CDM)</h1>
                    <p className="text-blue-200 text-xs font-medium uppercase tracking-widest mt-2">Shield • Pivot • Leader</p>
                </div>
            </header>
            <main className="flex-1 px-4 py-6 space-y-5">
                 {/* Intro */}
                 <div className="bg-white dark:bg-[#1e293b] p-5 rounded-xl shadow-sm">
                    <p className="text-sm italic text-gray-600 dark:text-gray-300">
                        A CDM (Defensive Midfielder) is the shield and pivot of the team. CDMs protect the defense, break up play, and control the match with intelligent positioning, anticipation, and ball distribution.
                    </p>
                 </div>

                 {/* 1. Defensive Positioning */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm p-5 border-l-4 border-[#c2185b]">
                    <SectionHeader icon="shield" title="Defensive Positioning" colorClass="border-[#c2185b]" />
                    <h3 className="text-xs font-bold text-[#c2185b] uppercase mb-2">Stay in front of the defensive line</h3>
                    <ul className="space-y-2">
                        <Point text="Stay in front of the defensive line." />
                        <Point text="Protect space between center-backs." />
                        <Point text="Read and close passing lanes." />
                        <Point text="Mark advanced wingers." />
                    </ul>
                    <div className="mt-3 p-2 bg-[#c2185b]/10 rounded border border-[#c2185b]/20 text-center">
                        <p className="text-xs font-bold text-[#c2185b] uppercase">“Read the game and protect the defense”</p>
                    </div>
                 </div>

                 {/* 2. Breaking the Play */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm p-5 border-l-4 border-indigo-600">
                    <SectionHeader icon="gpp_bad" title="Breaking the Play" colorClass="border-indigo-600" />
                    <h3 className="text-xs font-bold text-indigo-600 uppercase mb-2">(When you don't have the ball)</h3>
                    <ul className="space-y-2">
                        <Point text="Apply early pressure." />
                        <Point text="Create ball flow, make the ball roll looking for different lines of pass." />
                        <Point text="Drive or dribble into the space." />
                        <Point text="Clear or drop back tactically if needed." />
                    </ul>
                 </div>

                 {/* 3. Recovery & Shield */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm p-5 border-l-4 border-amber-500">
                    <SectionHeader icon="replay" title="Recovery & Shield" colorClass="border-amber-500" />
                    <ul className="space-y-2">
                        <Point text="Anticipate and intercept passes." />
                        <Point text="Protect the ball when recovering it by winning the position." />
                        <Point text="Use simple short passes under pressure." />
                    </ul>
                    <div className="mt-3 p-2 bg-amber-500/10 rounded border border-amber-500/20 text-center">
                        <p className="text-xs font-bold text-amber-600 uppercase">“Early pressure and protect the defense”</p>
                    </div>
                 </div>

                 {/* 4. Controlling the Tempo */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm p-5 border-l-4 border-blue-500">
                    <SectionHeader icon="tune" title="Controlling the Tempo" colorClass="border-blue-500" />
                    <ul className="space-y-2">
                        <Point text="Drop back to receive support from defense." />
                        <Point text="Play forward with fast and safe passes." />
                        <Point text="Balance the attack if fullbacks push up." />
                    </ul>
                    <div className="mt-3 p-2 bg-blue-500/10 rounded border border-blue-500/20 text-center">
                        <p className="text-xs font-bold text-blue-600 uppercase">“Speak, organize and lead like a captain”</p>
                    </div>
                 </div>

                 {/* 5. Key Attributes */}
                 <div className="bg-slate-800 text-white p-5 rounded-xl shadow-lg">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                        <span className="material-icons text-[#E91E63]">psychology</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide">Key Attributes</h2>
                    </div>
                    <ul className="space-y-2">
                         <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">star</span>
                            <span className="text-sm text-slate-300 leading-snug">Positioning & Anticipation</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">star</span>
                            <span className="text-sm text-slate-300 leading-snug">Tackling & Interception</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">star</span>
                            <span className="text-sm text-slate-300 leading-snug">Bravery & Intelligence under pressure</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">star</span>
                            <span className="text-sm text-slate-300 leading-snug">Short/Medium passing range</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">star</span>
                            <span className="text-sm text-slate-300 leading-snug">Strength & Stamina</span>
                        </li>
                    </ul>
                </div>

                {/* Footer */}
                <div className="text-center py-4">
                    <p className="font-display font-bold text-[#1a237e] dark:text-blue-300 uppercase tracking-widest text-sm">CDM: SHIELD • PIVOT • LEADER</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Protect & Connect - simple and effective.</p>
                </div>
            </main>
         </div>
    )
}

// --- Central Mid ---
export const CentralMid: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#f3f4f6] dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 min-h-screen font-body pb-24">
             <header className="sticky top-0 z-50 bg-[#f3f4f6]/90 dark:bg-[#0f172a]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-4 flex items-center justify-between">
                 <button onClick={() => navigate('/positions')} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-icons text-slate-500 dark:text-slate-400">arrow_back</span>
                </button>
                <span className="font-display font-bold text-xl tracking-wide uppercase">Central Mid (CM)</span>
                <div className="w-10"></div>
            </header>
            <main className="max-w-md mx-auto px-4 py-6 space-y-6">
                 {/* Intro */}
                 <div className="bg-white dark:bg-[#1e293b] p-5 rounded-xl shadow-sm">
                    <p className="text-sm italic text-gray-600 dark:text-gray-300 leading-relaxed">
                        The heartbeat of the team. A CM controls the flow, links defense to attack, and creates scoring opportunities through vision and technical precision.
                    </p>
                 </div>

                 {/* Positioning */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border-l-4 border-indigo-500 p-5">
                    <SectionHeader icon="my_location" title="Positioning" colorClass="border-indigo-500" />
                    <ul className="space-y-2">
                        <Point text="Find spaces in attack." />
                        <Point text="Play between the lines." />
                        <Point text="Stay central and advanced." />
                        <Point text="Receive from fellow midfielders." />
                    </ul>
                 </div>

                 {/* When You Have The Ball */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border-l-4 border-blue-500 p-5">
                    <SectionHeader icon="sports_soccer" title="When you have the ball" colorClass="border-blue-500" />
                    <ul className="space-y-2">
                        <Point text="2 - 3 touches max." />
                        <Point text="Pass and move." />
                        <Point text="Circulate the ball." />
                        <Point text="Mix between moving the ball and surprising with verticality." />
                    </ul>
                 </div>

                 {/* Creative Playmaker Tips */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border-l-4 border-purple-500 p-5">
                    <SectionHeader icon="lightbulb" title="Creative Playmaker Tips" colorClass="border-purple-500" />
                    <ul className="space-y-2">
                        <Point text="Vision and perception." />
                        <Point text="Quick decision making." />
                        <Point text="Use through-balls." />
                        <Point text="Create goal-scoring opportunities." />
                    </ul>
                 </div>

                 {/* Off-Ball Movement */}
                 <div className="bg-white dark:bg-[#1e293b] rounded-xl shadow-sm border-l-4 border-amber-500 p-5">
                    <SectionHeader icon="directions_run" title="Off-Ball Movement" colorClass="border-amber-500" />
                    <ul className="space-y-2">
                        <Point text="Make late runs into the box." />
                        <Point text="Support the striker." />
                        <Point text="Look for spaces to receive the ball." />
                    </ul>
                 </div>

                 {/* Mentality */}
                 <div className="bg-slate-800 text-white p-5 rounded-xl shadow-lg">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                        <span className="material-icons text-[#E91E63]">psychology</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide">Mentality</h2>
                    </div>
                    <ul className="space-y-2">
                         <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Be creative and proactive.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Keep your head up.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Be confident under pressure.</span>
                        </li>
                    </ul>
                </div>
            </main>
        </div>
    )
}

// --- Winger ---
export const Winger: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#f0f4f8] dark:bg-[#111827] text-gray-900 dark:text-gray-100 min-h-screen font-body pb-24">
             <header className="bg-[#1e3a8a] text-white p-4 sticky top-0 z-50 shadow-lg border-b-4 border-[#facc15]">
                <div className="flex items-center justify-between mb-2">
                    <button onClick={() => navigate('/positions')} className="p-2 rounded-full hover:bg-white/10">
                        <span className="material-icons">arrow_back</span>
                    </button>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#facc15]">Tactical Guide</div>
                     <div className="w-10"></div>
                </div>
                <h1 className="text-3xl font-display font-bold text-center uppercase leading-tight">
                    Winger <span className="text-[#facc15]">(EXT)</span>
                </h1>
            </header>
            <main className="p-4 space-y-6 max-w-md mx-auto">
                 {/* Intro */}
                 <div className="bg-white dark:bg-[#1f2937] p-5 rounded-xl shadow-sm">
                    <p className="text-sm italic text-gray-600 dark:text-gray-300 leading-relaxed">
                        The primary threat on the flanks. A Winger focuses on 1v1 dominance, stretching the defense, and delivering quality final balls.
                    </p>
                 </div>

                 {/* Positioning */}
                 <div className="bg-white dark:bg-[#1f2937] rounded-xl shadow-md border-l-4 border-indigo-500 p-5">
                    <SectionHeader icon="my_location" title="Positioning" colorClass="border-indigo-500" />
                    <ul className="space-y-2">
                        <Point text="Stay wide." />
                        <Point text="Receive with an open body (half-turn)." />
                        <Point text="Run into space behind the fullback." />
                        <Point text="High Press: If we are pressuring high, stay high and closer to the striker." />
                    </ul>
                 </div>

                 {/* When Receiving The Ball */}
                 <div className="bg-white dark:bg-[#1f2937] rounded-xl shadow-md border-l-4 border-blue-500 p-5">
                    <SectionHeader icon="sports_soccer" title="When Receiving The Ball" colorClass="border-blue-500" />
                    <ul className="space-y-2">
                        <Point text="Go 1v1 in attack." />
                        <Point text="Cross early." />
                        <Point text="Cut inside quickly." />
                        <Point text="Combine with CM: Look to play with the central midfielder." />
                        <Point text="Space for ST: Pass into the space for the striker." />
                    </ul>
                 </div>

                 {/* 1v1 Tips */}
                 <div className="bg-white dark:bg-[#1f2937] rounded-xl shadow-md border-l-4 border-[#facc15] p-5">
                    <SectionHeader icon="bolt" title="1v1 Tips" colorClass="border-[#facc15]" />
                    <ul className="space-y-2">
                        <Point text="Attack the defender's lead leg." />
                        <Point text="Use changes of pace." />
                        <Point text="Beat them on the outside or inside." />
                    </ul>
                 </div>

                 {/* Movements Without The Ball */}
                 <div className="bg-white dark:bg-[#1f2937] rounded-xl shadow-md border-l-4 border-purple-500 p-5">
                    <SectionHeader icon="directions_run" title="Movements Without The Ball" colorClass="border-purple-500" />
                    <ul className="space-y-2">
                        <Point text="Make diagonal runs." />
                        <Point text="Overlap or underlap the fullback." />
                        <Point text="Scan and move constantly." />
                    </ul>
                 </div>

                 {/* Defensive Role */}
                 <div className="bg-white dark:bg-[#1f2937] rounded-xl shadow-md border-l-4 border-red-500 p-5">
                    <SectionHeader icon="shield" title="Defensive Role" colorClass="border-red-500" />
                    <ul className="space-y-2">
                        <Point text="Track the opposing fullback." />
                        <Point text="Press quickly." />
                        <Point text="Force them inside." />
                    </ul>
                 </div>

                 {/* Mentality */}
                 <div className="bg-slate-800 text-white p-5 rounded-xl shadow-lg">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                        <span className="material-icons text-[#E91E63]">psychology</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide">Winger's Mentality</h2>
                    </div>
                    <div className="mb-3 text-[#facc15] font-bold uppercase tracking-wider text-sm border-b border-[#facc15]/30 pb-1 inline-block">
                        Be Brave!
                    </div>
                    <ul className="space-y-2">
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Be brave and direct.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Keep asking for the ball.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Choose confidence over perfection.</span>
                        </li>
                    </ul>
                </div>

            </main>
        </div>
    )
}

// --- Striker ---
export const Striker: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#F3F4F6] dark:bg-[#0F172A] font-body min-h-screen text-slate-800 dark:text-slate-100 pb-24">
             <header className="sticky top-0 z-50 bg-[#F3F4F6]/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between shadow-sm">
                <button onClick={() => navigate('/positions')} className="flex items-center text-slate-500 dark:text-slate-400 hover:text-[#D5006D] transition-colors">
                    <span className="material-icons-round text-2xl mr-1">chevron_left</span>
                    <span className="text-sm font-medium">Back</span>
                </button>
                <div className="text-xs font-bold tracking-wider uppercase text-[#D5006D] border border-[#D5006D] px-2 py-0.5 rounded-full">Forward</div>
            </header>
            <div className="px-6 pt-6 pb-2">
                <h1 className="font-display text-4xl leading-none font-bold uppercase text-slate-900 dark:text-white mb-2">
                    Striker <span className="text-[#D5006D]">(#9)</span>
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed font-medium">The focal point of the attack. A Striker is responsible for clinical finishing, stretching the backline, and clever movement to create goals.</p>
            </div>
             <main className="flex-1 px-4 py-4 space-y-4">
                 
                 {/* Positioning */}
                 <section className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border-l-4 border-indigo-500 overflow-hidden">
                    <div className="p-5">
                        <SectionHeader icon="my_location" title="Positioning" colorClass="border-indigo-500" />
                        <ul className="space-y-3">
                             <Point text="Anticipate the defender." />
                             <Point text="Play on the edge of the area." />
                             <Point text="Make constant runs." />
                        </ul>
                    </div>
                 </section>

                 {/* Inside the Area */}
                 <section className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border-l-4 border-red-600 overflow-hidden">
                    <div className="p-5">
                        <SectionHeader icon="sports_score" title="Inside the Area" colorClass="border-red-600" />
                        <ul className="space-y-3">
                             <Point text="Attack the near post or the far post." />
                             <Point text="Stay alert for rebounds." />
                        </ul>
                    </div>
                 </section>

                 {/* Off the Ball */}
                 <section className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border-l-4 border-amber-500 overflow-hidden">
                    <div className="p-5">
                        <SectionHeader icon="directions_run" title="Off the Ball" colorClass="border-amber-500" />
                        <ul className="space-y-3">
                             <Point text="Break the offside trap with timed runs." />
                             <Point text="If high on the pitch, drop deep to receive, combine and run." />
                             <Point text="If low on the pitch, play a strategic role to drag the defenders with you, be offside!" />
                        </ul>
                    </div>
                 </section>

                 {/* When Receiving the Ball */}
                 <section className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-sm border-l-4 border-blue-500 overflow-hidden">
                    <div className="p-5">
                        <SectionHeader icon="sports_soccer" title="When Receiving the Ball" colorClass="border-blue-500" />
                        <ul className="space-y-3">
                             <Point text="Turn and shoot quickly." />
                             <Point text="Protect the ball with your body." />
                             <Point text="Lay it off if you are heavily marked." />
                        </ul>
                    </div>
                 </section>

                 {/* Mentality */}
                 <div className="bg-slate-800 text-white p-5 rounded-xl shadow-lg">
                    <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/20">
                        <span className="material-icons text-[#E91E63]">psychology</span>
                        <h2 className="text-lg font-display font-bold uppercase tracking-wide">Striker's Mentality</h2>
                    </div>
                    <ul className="space-y-2">
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Be selfish, shoot.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Have confidence in front of the net.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="material-icons text-[#E91E63] text-sm mt-1">check_circle</span>
                            <span className="text-sm text-slate-300 leading-snug">Never stop moving.</span>
                        </li>
                    </ul>
                </div>

             </main>
        </div>
    )
}