import React, { useState, useEffect } from 'react';
import { Goal } from '../types';
import { getProductivityAdvice } from '../services/geminiService';

interface DayPlannerProps {
  goals: Goal[];
}

const DayPlanner: React.FC<DayPlannerProps> = ({ goals }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [advice, setAdvice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const totalMinutesRemaining = goals.filter(g => !g.isCompletedToday).reduce((acc, g) => acc + g.defaultDurationMinutes, 0);
  const hoursLeft = Math.floor(totalMinutesRemaining / 60);
  const minsLeft = totalMinutesRemaining % 60;

  const handleGetAdvice = async () => {
    setIsLoading(true);
    const adviceText = await getProductivityAdvice(goals, formattedTime);
    setAdvice(adviceText);
    setIsLoading(false);
  };

  return (
    <div className="w-full bg-white/90 border-b border-zinc-200 sticky top-0 z-20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Time & Status */}
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-zinc-400 font-medium uppercase tracking-widest">Current Time</div>
              <div className="text-3xl font-bold text-zinc-900 font-mono">{formattedTime}</div>
            </div>
            <div className="h-10 w-px bg-zinc-200 hidden md:block"></div>
            <div>
              <div className="text-xs text-zinc-400 font-medium uppercase tracking-widest">Pending Work</div>
              <div className="text-lg text-zinc-700 font-medium">
                <span className="text-indigo-600 font-bold">{hoursLeft}h {minsLeft}m</span> remaining
              </div>
            </div>
          </div>

          {/* AI Trigger */}
          <div className="flex-1 w-full md:w-auto md:max-w-2xl flex flex-col items-end">
             {!advice ? (
               <button 
                onClick={handleGetAdvice}
                disabled={isLoading || totalMinutesRemaining === 0}
                className="flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
               >
                 {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Schedule...
                    </>
                 ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      Optimize My Day
                    </>
                 )}
               </button>
             ) : (
               <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 relative w-full animate-fade-in shadow-sm">
                 <button 
                  onClick={() => setAdvice(null)}
                  className="absolute top-2 right-2 text-indigo-400 hover:text-indigo-700"
                 >
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                     <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                   </svg>
                 </button>
                 <p className="text-sm text-indigo-900 pr-6 leading-relaxed">{advice}</p>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayPlanner;