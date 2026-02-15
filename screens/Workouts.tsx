import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckItem: React.FC<{ label: string; sub?: string; checked?: boolean; image?: string; icon?: string; color?: string }> = ({ label, sub, checked = false, image, icon, color = "primary" }) => {
    const [isChecked, setIsChecked] = useState(checked);
    const accentColor = color === "cyan" ? "text-cyan-500" : "text-[#E91E63]";
    const borderColor = color === "cyan" ? "border-cyan-500" : "border-[#E91E63]";
    const bgChecked = color === "cyan" ? "checked:bg-cyan-500 checked:border-cyan-500" : "checked:bg-[#E91E63] checked:border-[#E91E63]";

    return (
        <label className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
            <div className="relative flex items-center justify-center w-5 h-5">
                <input
                    type="checkbox"
                    className={`peer appearance-none w-5 h-5 rounded border-slate-300 dark:border-slate-600 ${bgChecked} focus:ring-0 transition duration-150 ease-in-out cursor-pointer`}
                    checked={isChecked}
                    onChange={() => setIsChecked(!isChecked)}
                />
                <span className="material-icons absolute text-white text-[16px] opacity-0 peer-checked:opacity-100 pointer-events-none transform scale-50 peer-checked:scale-100 transition-all">check</span>
            </div>
            
            {image ? (
                <img alt={label} className="w-10 h-10 rounded-md object-cover bg-slate-200" src={image} />
            ) : icon ? (
                <span className={`w-10 h-10 rounded-md bg-slate-200 dark:bg-slate-700 flex items-center justify-center ${accentColor} material-symbols-outlined text-[20px]`}>{icon}</span>
            ) : null}

            <div className="flex-1">
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{label}</p>
                {sub && <p className="text-xs text-slate-500">{sub}</p>}
            </div>
        </label>
    );
};

export const Strength: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#0F172A] text-slate-900 dark:text-slate-100 font-sans min-h-screen pb-24">
      <header className="sticky top-0 z-50 bg-[#F8FAFC]/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="px-5 py-4 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate(-1)} className="text-xs font-bold tracking-widest text-[#E91E63] uppercase flex items-center gap-1">
                <span className="material-icons text-sm">arrow_back</span>
                USWFC 3rd Team
            </button>
            <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800">
              <span className="material-icons-outlined text-sm">more_horiz</span>
            </button>
          </div>
          <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">
            Strength Training <span className="text-[#E91E63]">Programmes</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Select a routine to begin</p>
        </div>
      </header>

      <main className="px-4 py-6 space-y-6">
        <details className="group bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm" open>
          <summary className="flex items-center justify-between p-5 cursor-pointer bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors list-none">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E91E63]/10 flex items-center justify-center text-[#E91E63]">
                <span className="material-icons-outlined">home</span>
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">Home Strength</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">No equipment needed</p>
              </div>
            </div>
            <span className="material-icons-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
          </summary>
          <div className="p-4 space-y-6 border-t border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider mb-3 pl-1">Warm Up</h3>
              <div className="space-y-2">
                <CheckItem label="10 x Squat" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDrUBSacwz11sJ9VPLaB69A4DLg4_z04fjpFt7eUCGC85rBKGmMWPahEpB6sqWP2pG0uqGaSUaBh2K7xbeoo8-1Qw5QsaRrIpnXPd85h36DjUSAuYLL_mA1NuarFiYRju8D2iaoPmvNJ12UDpHwiM1nnqRxzsggTEkf0TPBjbPurDwLucl3mhK4ZVceYUs9aG1wNnb8zFEl70L27MvUL1hwENplIG572hRvKgljYNZ0BTv4SLTQF_ysuPO-xgZ8vcX3IkG4a1aHoqkr" />
                <CheckItem label="6 x Lunge & Twist" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBtqtyLb1JEBCB2icHUe9oPMwAC-BTnmQs5tcMinbHxLravYaOQqb4NG3sMnDTOUJcjcgCKYp-xJdlTRMTsLgQTskF0jmZX43jjSwGzn6C0xXCeO48qr8DZ-xVUx6uGLKz5miiNvQeZqjbLnfk8PBUgCSgC7JucGy4FchfPB54fCvImlcD7w6DtaUG3UL_4LMzcCKf42rtMSpdfc2L-9Z7Z28ENhTc9PF5n8kWBSiPPR6TVagBhK3WV-wPb4_Cst00hkkI2pgdiy0jV" />
                <CheckItem label="8 x High Plank Reach" image="https://lh3.googleusercontent.com/aida-public/AB6AXuACyfXfDJK3bvFGkcHr-z6MiYNaPOJSsACWe8-kqv7-G8zRve-xh10_nAtjxFnLuiB2ZZ3VEDS3vy4ogETFwXdj98BfunFhByEScctsVjRXH0Kz76pf48L6WbShaBW7rUlirQuer0ONGbJCzwFJevPPW3yiwYCbnct9ayjQ9Q6TT6LWBaEMCw5ND461doOLrD4hOWOAB4SJfQ2aQAOe_E-1gGx79fEyM8sEsM2dx-xm3QOiNY8oqsm4BJdC3hg7F85gjf3svz32rXE8" />
                <CheckItem label="10 x Glute Bridges" image="https://lh3.googleusercontent.com/aida-public/AB6AXuD6kNwUx1b4IZUy39I4H1B8GByO9DC1I_W6GYe7svpdE8RoxTcaiN7jIX_APvqwMAfntgh2eF1BktqSgNo_V6a8JIjttNpkvHsGB61egpt18UlP26SAPkIQx1gpOH8AZs410JcYpWr-4wDuvFUG_pU63dthqPKBdJMYA_rMDs38nym_D4pKiG9EfqCC6u3ognB50XrSo3VOw9pTBmyK--3T3iQIIHCpCTJiS4_ispUayt7WXQMuH8lTCLDF4hVkmHL56zs6dAJsLl61" />
                <CheckItem label="20 x Jumping Jacks" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDpwL-J-Dt2dY4yrtJH98mPA83BiDWDqdg42lfUDO4jqdZaKt0hD2MwHglOxgEsKrpql4_pKhptiMfrNlJPg55li-Pfdq_hCQPAI3terCJkO5futzWXWq-ipDpRGtG0si7dN9UKmb5J05Hvil2PVN1BDvJf9qDEcg7rgc8wbKsU4St0RSc2dq3i2JkI-mBGqXC2GCUG1nhkAT_elFcIVNxR_34HXIHYg7ANvP9Q4LpVRiw5LMG1YCOsncxyen1zJd_PGTypJU6_TH17" />
                <CheckItem label="2 min Light Jog/Run" icon="directions_run" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 pl-1">
                <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider">Set 1</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">4 ROUNDS</span>
              </div>
              <div className="space-y-2">
                <CheckItem label="Squat (Pause)" sub="12 reps" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDTP5mU8Gk47OvP6MJ3N_0kmA4AYVWLJ7Lrh8er-kWjaPg2wh2SmsqACQHvtDUVgsxiEQyqQLtPLdqtrrs9VdH_PsnX5b6JzXW-aCE3sVsnxheiKWDYOp_yLuigZJElOyAKkD9QYNbAyL29jH999JbodUTsqpTT0rE1UaTO9ZAEw0D-5Vdx89oXtSGg9EHNUVO2cPKXH-VMtWadAzJfOLw4A1k9CKZM43JrEAGqrLq8s9mVl42Vd6f36wJ4c1pwne1KXN5zKtkqfOB-" />
                <CheckItem label="Single leg bounds" sub="6 reps e/s" image="https://lh3.googleusercontent.com/aida-public/AB6AXuDpwL-J-Dt2dY4yrtJH98mPA83BiDWDqdg42lfUDO4jqdZaKt0hD2MwHglOxgEsKrpql4_pKhptiMfrNlJPg55li-Pfdq_hCQPAI3terCJkO5futzWXWq-ipDpRGtG0si7dN9UKmb5J05Hvil2PVN1BDvJf9qDEcg7rgc8wbKsU4St0RSc2dq3i2JkI-mBGqXC2GCUG1nhkAT_elFcIVNxR_34HXIHYg7ANvP9Q4LpVRiw5LMG1YCOsncxyen1zJd_PGTypJU6_TH17" />
                <CheckItem label="Tricep dips" sub="12 reps" image="https://lh3.googleusercontent.com/aida-public/AB6AXuB-5yhZAfggr_R8PjCxjHZWi-Jc_fWnZcTMXkE-qqh4c1jWFVFag8GY2K2pQm50H2n8-n3TK7UKaXGM_BB6nw-ed4VelO8oJWTAdOmEcwBSLX_x8FCgOwy-VFLfqB8lEGmJXQiZsAZBNYzhhB7jSFruwyjBXdYaFnUR1p-kwJSI3ywM05XNtWF5_yPWTglIT6FFQRDlvCNAiy1GpmHN0R6rpRHjDv_MqntiOx4AviTwRyfqRQLGRROVJXu5OeII_DOeXs19dVzgWZWI" />
                <CheckItem label="Push-ups" sub="10 reps" icon="fitness_center" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 pl-1">
                <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider">Set 2</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">4 ROUNDS</span>
              </div>
              <div className="space-y-2">
                <CheckItem label="Single leg bridge" sub="12 reps e/s" image="https://lh3.googleusercontent.com/aida-public/AB6AXuD6kNwUx1b4IZUy39I4H1B8GByO9DC1I_W6GYe7svpdE8RoxTcaiN7jIX_APvqwMAfntgh2eF1BktqSgNo_V6a8JIjttNpkvHsGB61egpt18UlP26SAPkIQx1gpOH8AZs410JcYpWr-4wDuvFUG_pU63dthqPKBdJMYA_rMDs38nym_D4pKiG9EfqCC6u3ognB50XrSo3VOw9pTBmyK--3T3iQIIHCpCTJiS4_ispUayt7WXQMuH8lTCLDF4hVkmHL56zs6dAJsLl61" />
                <CheckItem label="Split jump" sub="6 reps (Max effort)" icon="rocket_launch" />
                <CheckItem label="Shoulder taps" sub="20 reps" icon="touch_app" />
                <CheckItem label="Step ups" sub="10 reps e/s" icon="directions_walk" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 pl-1">
                <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider">Set 3</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">3 ROUNDS</span>
              </div>
              <div className="space-y-2">
                <CheckItem label="Side Plank" sub="30s e/s" icon="accessibility_new" />
                <CheckItem label="Dead bugs" sub="10 reps e/s" icon="horizontal_rule" />
                <CheckItem label="Russian Twists" sub="20 reps total" icon="refresh" />
                <CheckItem label="Mountain Climbers" sub="30 reps total" icon="keyboard_double_arrow_up" />
              </div>
            </div>

             <div>
                <h3 className="text-sm font-bold text-cyan-500 uppercase tracking-wider mb-3 pl-1">Cool Down</h3>
                <div className="space-y-2">
                    <CheckItem label="Glute Stretch" sub="20s each" icon="self_improvement" color="cyan" />
                    <CheckItem label="Quad Stretch" sub="20s each" icon="accessibility" color="cyan" />
                    <CheckItem label="Hamstring Stretch" sub="20s each" icon="directions_walk" color="cyan" />
                    <CheckItem label="Calf Stretch" sub="20s each" icon="airline_seat_legroom_extra" color="cyan" />
                    <CheckItem label="Chest Stretch" sub="20s each" icon="pan_tool" color="cyan" />
                    <CheckItem label="Child's Pose" sub="30s hold" icon="child_care" color="cyan" />
                </div>
            </div>
          </div>
        </details>

        <details className="group bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <summary className="flex items-center justify-between p-5 cursor-pointer bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors list-none">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E91E63]/10 flex items-center justify-center text-[#E91E63]">
                <span className="material-icons-outlined">fitness_center</span>
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">Gym Strength</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Requires weights</p>
              </div>
            </div>
            <span className="material-icons-outlined text-slate-400 group-open:rotate-180 transition-transform">expand_more</span>
          </summary>
          <div className="p-4 space-y-6 border-t border-slate-200 dark:border-slate-800">
             <div>
              <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider mb-3 pl-1">Warm Up</h3>
              <div className="space-y-2">
                <CheckItem label="5 min Rowing Machine" sub="Steady pace" image="https://lh3.googleusercontent.com/aida-public/AB6AXuD2g2lF_HrO6ZsS9DAlO6mc7iO1PHG1TBuW5WhWvIMgge0WeAxWr9cJqd2NYixwfaw11ek78m5JN_Srd-E9FUf1OyrJDNJYsG64ceyVilH5KLW9W1tMnB9LzJE0NhPwCwy2CKlICAFS5dMs-tawYI8Vd8Uzi61HsQnY_bUsy3KUptUAqc2Lmgf1Jhky0GtGBhmRSsmIYg0wEN6SQrs44mpidQmAjMSwjocV7kUp8zYSRCNcua-9ZqU1goGB3BI9m5RfxtkwN9AtBQro" />
                <CheckItem label="Dynamic Stretching" sub="Full body" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBqPzyzGhNbvJ8RWIftlZWARKkKEs1_jlTiHUHrW5oH1WqlWIdVjQs5dWWSEhT8eyj7uLB09WgfYwLhik45idu6wGAZ37Ql6b9yy46dV0EaV3P3EGi2wwTqcD84tln4K_yCA43StbTPi0hec7FDoysiFYVWKE5_Zl7BocipPhCwjZ6fQq6W5cznDl4vAqKmpI-to1GkjGuuwzMORDcCHABM4hASgeHMUIIaBKdCABwQfBjxMCGaYdALyjj5dMnF0fil88H5GY3WJxHC" />
                <CheckItem label="Arm Circles" sub="10 forward/10 backward" icon="rotate_right" />
                <CheckItem label="Leg Swings" sub="10 each leg" icon="accessibility" />
                <CheckItem label="Bodyweight Squats" sub="15 reps" icon="fitness_center" />
                <CheckItem label="Walking Lunges" sub="10 reps e/s" icon="directions_walk" />
              </div>
            </div>
             <div>
              <div className="flex items-center justify-between mb-3 pl-1">
                <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider">Set 1</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">3 SETS</span>
              </div>
               <div className="space-y-2">
                    <CheckItem label="Barbell Back Squat" sub="8-10 reps" image="https://lh3.googleusercontent.com/aida-public/AB6AXuCGJPkCq509UxJ0FZXgeuC--7mOyY8SSF0HTnSVcgdjbYFllgJr-OISB8EDwAtGymcE2xL-DBl1mvtQZs_1IUKNHt5MtOJF2_ZLDcTgirBsDwcActOxBhlcBA28NuZngOXI6kWp0IcisQbLQ3KuQHAlX_scUwrIKEBaBF5UzfYoghCLUPh6biRQhlkSrTFYmOMRcZOvQwv7s3f-T2voSvItCbD5c_Z_e8x4FkXOxOU4BFLWj-ojSil5EnD8nP9zteGP4hMaZtL1arq9" />
                    <CheckItem label="Romanian Deadlift" sub="10 reps" image="https://lh3.googleusercontent.com/aida-public/AB6AXuBXbUsWRgtOpOcdzSyOUUzbbq5ohAXRZKO6yr01QdrdeHU75t6gGX5IQ5FllJz3yCGA0xSTDJjJ63xIFGoWUnwUCa1B9rMI3LvWjy-N-3pu3i6ZlJP_OQ7OAZDULhMgUI0GWn0AXf0xdyM0NXtkOIuTgFGwNby2OaXekecQhwUrJIal7qqQzx_Pf5VOideAv-W3YPi614z2nQsPre1HQ_MIwLtWt0gSLVg-csQt5CxcKyXWNeowh0p4CCfCMxpXNZ0ArehGWSI3IAdW" />
                    <CheckItem label="Barbell Bench Press" sub="8-10 reps" icon="fitness_center" />
                    <CheckItem label="Pull Ups / Lat Pulldown" sub="8-10 reps" icon="vertical_align_top" />
               </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-3 pl-1">
                <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider">Set 2</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">3 SETS</span>
              </div>
              <div className="space-y-2">
                <CheckItem label="Bulgarian Split Squats" sub="8-10 reps e/s" icon="directions_walk" />
                <CheckItem label="Dumbbell Shoulder Press" sub="10-12 reps" icon="fitness_center" />
                <CheckItem label="Kettlebell Swings" sub="15 reps" icon="fitness_center" />
                <CheckItem label="Medicine Ball Slams" sub="12 reps" icon="sports_basketball" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 pl-1">
                <h3 className="text-sm font-bold text-[#E91E63] uppercase tracking-wider">Set 3</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">3 SETS</span>
              </div>
              <div className="space-y-2">
                <CheckItem label="Leg Press" sub="10-12 reps" icon="fitness_center" />
                <CheckItem label="Seated Cable Row" sub="10-12 reps" icon="rowing" />
                <CheckItem label="Calf Raises" sub="15 reps" icon="airline_seat_legroom_extra" />
                <CheckItem label="Hanging Leg Raise" sub="10 reps" icon="vertical_align_top" />
              </div>
            </div>

            <div>
                <h3 className="text-sm font-bold text-cyan-500 uppercase tracking-wider mb-3 pl-1">Cool Down</h3>
                <div className="space-y-2">
                    <CheckItem label="Foam Roll: Quads" sub="1 min" icon="texture" color="cyan" />
                    <CheckItem label="Foam Roll: Calves" sub="1 min" icon="texture" color="cyan" />
                    <CheckItem label="Hamstring Static Stretch" sub="30s e/s" icon="accessibility_new" color="cyan" />
                    <CheckItem label="Groin Stretch" sub="30s e/s" icon="self_improvement" color="cyan" />
                    <CheckItem label="Upper Body Stretch" sub="30s" icon="accessibility" color="cyan" />
                    <CheckItem label="Deep Breathing / Mindfulness" sub="1 min" icon="spa" color="cyan" />
                </div>
            </div>
          </div>
        </details>
      </main>
    </div>
  );
};

export const Running: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#f8f6f7] dark:bg-[#0a0f1c] font-lexend text-gray-800 dark:text-gray-100 min-h-screen antialiased flex flex-col selection:bg-[#ee2bad] selection:text-white">
            <header className="fixed top-0 w-full z-50 bg-[#f8f6f7]/90 dark:bg-[#0a0f1c]/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800/50">
                <div className="px-4 h-16 flex items-center justify-between max-w-lg mx-auto w-full">
                    <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#162032] transition-colors group">
                        <span className="material-icons text-gray-600 dark:text-gray-300 group-hover:text-[#ee2bad] transition-colors">arrow_back_ios_new</span>
                    </button>
                    <h1 className="text-lg font-bold tracking-tight">Running Drills</h1>
                    <button className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-[#162032] transition-colors group">
                        <span className="material-icons text-gray-600 dark:text-gray-300 group-hover:text-[#ee2bad] transition-colors">settings</span>
                    </button>
                </div>
            </header>
            <main className="flex-grow pt-24 pb-28 px-4 w-full max-w-lg mx-auto flex flex-col gap-6">
                <div className="mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Weekly Runs</h2>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-light">Training schedule for USWFC 3rd team players.</p>
                    <p className="text-[#ee2bad] text-sm font-normal mt-2 bg-[#ee2bad]/10 p-3 rounded-xl border border-[#ee2bad]/20">First times doing the workout, must be an exploratory stage, adapt times or distances at your needs.</p>
                </div>
                <div className="flex flex-col gap-5">
                    {[
                        { title: "Fartlek (speed play)", icon: "sprint", desc: ["Start with a 10 min easy warm up jog.", "Find a route with landmarks (lamp posts, trees etc).", "Alternate between sprinting to a landmark and jogging recovery to the next one.", "Continue for 20 mins. Cool down with 5-10 min jog."], meta: ["35-40 mins", "High Intensity"], bgIcon: "speed" },
                        { title: "20:40s", icon: "timer", desc: ["Run hard for 20 seconds, jog for 40 seconds.", "Repeat this cycle continuously for 20 minutes.", "Focus on maintaining sprint form even when tired.", "Ideal for improving recovery rate between efforts."], meta: ["20 mins", "Explosive"], bgIcon: "timer_10_alt_1" },
                        { title: "Inverted pyramid", icon: "bar_chart", desc: ["Warm up thoroughly.", "Run intervals: 1 min, 2 min, 3 min, 4 min, 3 min, 2 min, 1 min.", "Rest for exactly 1 minute between each interval.", "Pace yourself on the longer intervals; push hard on the short ones."], meta: ["~30 mins", "Endurance"], bgIcon: "filter_list" },
                        { title: "Hill sprints", icon: "hiking", desc: ["Find a steep hill (approx 30-40m long).", "Sprint up at 90-95% max effort.", "Walk back down slowly for recovery.", "Complete 10-12 repetitions. Focus on knee drive and arm movement."], meta: ["Variable", "Strength"], bgIcon: "landscape" },
                        { title: "3km time trial", icon: "directions_run", desc: ["Treat this as a race condition.", "Warm up well. Map out a flat 3km route.", "Run at your maximum sustainable pace for the distance.", "Record your time to benchmark fitness progress for the season."], meta: ["15-25 mins", "Benchmark"], bgIcon: "flag" }
                    ].map((drill, idx) => (
                         <article key={idx} className="bg-white dark:bg-[#162032] rounded-2xl p-6 border border-gray-200 dark:border-gray-800/50 shadow-lg relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <span className="material-symbols-outlined text-6xl text-[#ee2bad] transform rotate-12">{drill.bgIcon}</span>
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="material-symbols-outlined text-[#ee2bad] text-2xl">{drill.icon}</span>
                                    <h3 className="text-xl font-bold text-[#ee2bad]">{drill.title}</h3>
                                </div>
                                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-200 font-light leading-relaxed">
                                    {drill.desc.map((d, i) => <p key={i}>{d}</p>)}
                                </div>
                                <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
                                    <span className="flex items-center gap-1"><span className="material-icons text-xs">timer</span> {drill.meta[0]}</span>
                                    <span className="flex items-center gap-1"><span className="material-icons text-xs">local_fire_department</span> {drill.meta[1]}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </main>
            <div className="fixed bottom-0 w-full z-40 bg-gradient-to-t from-[#f8f6f7] dark:from-[#0a0f1c] via-[#f8f6f7] dark:via-[#0a0f1c] to-transparent pt-10 pb-6 px-4">
                <div className="max-w-lg mx-auto flex gap-3">
                    <button className="flex-1 bg-[#ee2bad] hover:bg-[#c41e8c] text-white font-semibold py-4 rounded-full shadow-lg shadow-[#ee2bad]/25 transition-all active:scale-95 flex items-center justify-center gap-2">
                        <span className="material-icons">play_arrow</span>
                        Start Session
                    </button>
                    <button className="aspect-square h-auto bg-white dark:bg-[#162032] border border-gray-200 dark:border-gray-700 text-white rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shadow-lg">
                        <span className="material-icons text-[#ee2bad]">calendar_today</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export const Abs: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#f8f6f7] dark:bg-[#22101c] font-lexend text-gray-900 dark:text-white antialiased min-h-screen flex flex-col relative overflow-hidden">
            <header className="sticky top-0 z-30 bg-[#f8f6f7]/95 dark:bg-[#22101c]/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5 px-6 py-4 flex items-center justify-between">
                <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-white/5 hover:bg-[#ee2bad]/10 transition-colors group border border-gray-200 dark:border-white/10">
                    <span className="material-icons text-gray-600 dark:text-gray-300 group-hover:text-[#ee2bad] transition-colors">arrow_back</span>
                </button>
                <h1 className="text-lg font-bold tracking-tight text-center uppercase text-gray-800 dark:text-white">Abs & Core</h1>
                <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors">
                    <span className="material-icons text-gray-500 dark:text-gray-400">tune</span>
                </button>
            </header>
            <main className="flex-1 overflow-y-auto no-scrollbar px-5 pb-32 space-y-8 pt-4">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-[#ee2bad]/20 text-[#ee2bad] border border-[#ee2bad]/20">Phase 1</span>
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">USWFC 3rd Team</span>
                    </div>
                    <h2 className="text-3xl font-bold leading-none text-gray-900 dark:text-white">Core Modules</h2>
                    <div className="bg-[#ee2bad]/10 border border-[#ee2bad]/20 rounded-xl p-3 flex gap-3 items-center">
                        <span className="material-icons text-[#ee2bad]">emoji_events</span>
                        <p className="text-[#ee2bad] font-bold text-sm leading-tight">Goal: Complete 2 different sessions per week</p>
                    </div>
                </div>

                {[
                    { title: "Ab Attack", items: [{ name: "Flutter Kicks", reps: "20 Reps", icon: "flutter_dash" }, { name: "High Crunches", reps: "20 Reps", icon: "accessibility_new" }, { name: "Sitting Twists", reps: "20 Reps", icon: "rotate_right" }, { name: "Knee-to-Elbows", reps: "20 Reps", icon: "airline_seat_legroom_extra" }] },
                    { title: "At-Home Abs", items: [{ name: "Knee-to-Elbows", reps: "10 Reps", icon: "fitness_center" }, { name: "Leg Raises", reps: "8 Reps", icon: "vertical_align_top" }, { name: "Upward Downward Dog", reps: "8 Reps", icon: "self_improvement" }, { name: "Elbow Plank Step-Outs", reps: "10 Reps", icon: "directions_run" }, { name: "Side Plank Rotations", reps: "8 Reps", icon: "sync_alt" }, { name: "Side Bridges", reps: "8 Reps", icon: "horizontal_rule" }] },
                    { title: "Code of Abs", items: [{ name: "Sit-ups", reps: "10 Reps", icon: "airline_seat_recline_normal" }, { name: "Reverse Crunches", reps: "10 Reps", icon: "unfold_less" }, { name: "Scissors", reps: "8 Reps", icon: "content_cut" }, { name: "Plank Hold", reps: "10-count", icon: "timer" }] },
                    { title: "Abs Defined", items: [{ name: "Reverse Crunches", reps: "10 Reps", icon: "restart_alt" }, { name: "Sitting Twists", reps: "4 Reps", icon: "accessible_forward" }, { name: "Crunch Kicks", reps: "10 Reps", icon: "sports_gymnastics" }, { name: "Raised Leg Circles", reps: "4 Reps", icon: "radio_button_unchecked" }] }
                ].map((section, idx) => (
                    <section key={idx}>
                        <div className="flex items-center justify-between mb-4 px-1">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <span className="w-1 h-6 bg-[#ee2bad] rounded-full"></span>
                                {section.title}
                            </h3>
                            <span className="text-xs font-medium bg-white dark:bg-[#2d1b27] px-2 py-1 rounded-md border border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400">3-5 Sets</span>
                        </div>
                        <div className="bg-white dark:bg-[#2d1b27] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-white/5">
                            <div className="space-y-4">
                                {section.items.map((ex, i) => (
                                    <div key={i} className="flex items-center gap-4 border-b border-gray-100 dark:border-white/5 pb-3 last:border-0 last:pb-0 group">
                                        <div className="w-12 h-12 bg-gray-100 dark:bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                                            <span className="material-symbols-outlined text-2xl text-gray-400">{ex.icon}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-gray-900 dark:text-white text-sm">{ex.name}</h4>
                                            <p className="text-xs text-[#ee2bad] font-bold mt-0.5">{ex.reps}</p>
                                        </div>
                                        <label className="relative flex items-center justify-center w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full cursor-pointer hover:border-[#ee2bad] transition-colors">
                                            <input className="peer appearance-none w-full h-full rounded-full checked:bg-[#ee2bad] checked:border-[#ee2bad] transition-all" type="checkbox" />
                                            <span className="material-icons text-white text-[16px] absolute opacity-0 peer-checked:opacity-100 pointer-events-none transform scale-50 peer-checked:scale-100 transition-all">check</span>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                ))}
            </main>
            <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-[#f8f6f7] dark:from-[#22101c] via-[#f8f6f7]/95 dark:via-[#22101c]/95 to-transparent z-40">
                <div className="flex items-center gap-4 bg-white/90 dark:bg-[#2d1b27]/90 backdrop-blur-md border border-gray-200 dark:border-white/10 p-2 rounded-full shadow-2xl">
                    <div className="w-12 h-12 rounded-full bg-[#ee2bad] flex items-center justify-center text-white shrink-0 shadow-lg shadow-[#ee2bad]/30">
                        <span className="material-icons">play_arrow</span>
                    </div>
                    <div className="flex-1 min-w-0 pr-2">
                        <div className="text-xs text-[#ee2bad] uppercase font-bold tracking-wider">Current Session</div>
                        <div className="text-sm text-gray-900 dark:text-white font-medium truncate">Abs & Core Phase 1 • 25 min</div>
                    </div>
                    <button className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white transition-colors">
                        <span className="material-icons">list</span>
                    </button>
                </div>
            </div>
        </div>
    )
}