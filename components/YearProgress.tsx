import React from 'react';

const YearProgress: React.FC = () => {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 1);
  const diff = now.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay) + 1;
  
  const isLeap = (year: number) => new Date(year, 1, 29).getMonth() === 1;
  const daysInYear = isLeap(now.getFullYear()) ? 366 : 365;
  const daysLeft = daysInYear - dayOfYear;
  const percentage = Math.round((dayOfYear / daysInYear) * 100);

  return (
    <div className="glass-panel rounded-2xl p-5 border border-zinc-200 shadow-sm">
      <div className="flex justify-between items-end mb-3">
         <div>
           <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Year Progress</h3>
           <div className="text-3xl font-mono font-bold text-zinc-900 mt-1">{percentage}%</div>
         </div>
         <div className="text-right">
           <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Time Remaining</div>
           <div className="text-xl font-bold text-zinc-800">{daysLeft} <span className="text-sm font-normal text-zinc-500">days</span></div>
         </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-zinc-100 rounded-full h-2 overflow-hidden mb-4 border border-zinc-200">
        <div 
          className="bg-gradient-to-r from-zinc-300 to-zinc-600 h-full rounded-full" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      
      <p className="text-[10px] text-zinc-500 italic border-l-2 border-zinc-300 pl-2">
        "The bad news is time flies. The good news is you're the pilot."
      </p>
    </div>
  );
};

export default YearProgress;