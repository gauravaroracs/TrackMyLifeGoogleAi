import React, { useState, useEffect, useRef } from 'react';
import { Goal } from '../types';

interface GoalCardProps {
  goal: Goal;
  onComplete: (id: string, minutesSpent: number) => void;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  index: number; // For staggered animation
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, onComplete, onEdit, onDelete, index }) => {
  // Timer state
  const [timeLeft, setTimeLeft] = useState(goal.defaultDurationMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  // Ref to hold the interval ID
  const timerRef = useRef<number | null>(null);

  // Reset timer if the goal duration changes from parent edit
  useEffect(() => {
    if (!isActive && !isPaused) {
      setTimeLeft(goal.defaultDurationMinutes * 60);
    }
  }, [goal.defaultDurationMinutes]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isActive && !isPaused) {
      // Pause
      setIsPaused(true);
      if (timerRef.current) window.clearInterval(timerRef.current);
    } else {
      // Start or Resume
      setIsActive(true);
      setIsPaused(false);
    }
  };

  const resetTimer = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (timerRef.current) window.clearInterval(timerRef.current);
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(goal.defaultDurationMinutes * 60);
  };

  useEffect(() => {
    if (isActive && !isPaused) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            // Timer finished
            if (timerRef.current) window.clearInterval(timerRef.current);
            setIsActive(false);
            onComplete(goal.id, goal.defaultDurationMinutes);
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isActive, isPaused, goal.id, goal.defaultDurationMinutes, onComplete]);

  // Colors based on category
  const isStudy = goal.category === 'Studies';
  const accentColor = isStudy ? 'text-indigo-600' : 'text-emerald-600';
  const accentBg = isStudy ? 'bg-indigo-500' : 'bg-emerald-500';
  const borderColor = isStudy ? 'group-hover:border-indigo-500/40' : 'group-hover:border-emerald-500/40';

  return (
    <div 
      className={`group relative flex flex-col p-4 rounded-xl border border-zinc-200 bg-white transition-all duration-300 animate-fade-in-up ${borderColor} hover:shadow-md hover:-translate-y-1`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Edit/Delete Hover Menu */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
        <button 
          onClick={() => onEdit(goal)}
          className="p-1.5 rounded-md bg-zinc-100 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200 transition-colors"
          title="Edit Goal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
        </button>
        <button 
          onClick={() => onDelete(goal.id)}
          className="p-1.5 rounded-md bg-zinc-100 text-zinc-500 hover:text-red-600 hover:bg-red-50 transition-colors"
          title="Delete Goal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      <div className="flex justify-between items-start">
        <div className="pr-12">
          <span className={`inline-block w-1.5 h-1.5 rounded-full mb-2 ${accentBg}`}></span>
          <h3 className={`text-base font-semibold ${goal.isCompletedToday ? 'text-zinc-400 line-through decoration-zinc-300' : 'text-zinc-900'} leading-tight`}>
            {goal.title}
          </h3>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div className="flex gap-2">
          {!goal.isCompletedToday ? (
            <>
              <button
                onClick={toggleTimer}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-all ${isStudy ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-emerald-600 hover:bg-emerald-700'} shadow-sm`}
              >
                {isActive && !isPaused ? 'Pause' : 'Start Focus'}
              </button>
              {(isActive || isPaused) && (
                <button
                  onClick={resetTimer}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 bg-zinc-100 hover:bg-zinc-200 hover:text-black transition-colors"
                >
                  Reset
                </button>
              )}
            </>
          ) : (
             <span className="px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 text-zinc-400 cursor-default border border-zinc-200">
               Done
             </span>
          )}
        </div>

        <div className={`font-mono text-xl tracking-tight font-bold ${isActive ? accentColor : 'text-zinc-400'} ${goal.isCompletedToday ? 'opacity-40' : ''}`}>
          {formatTime(timeLeft)}
        </div>
      </div>
      
      {/* Progress bar background for active state */}
      {isActive && !isPaused && (
        <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-transparent via-zinc-400 to-transparent w-full opacity-20 animate-pulse"></div>
      )}
    </div>
  );
};

export default GoalCard;