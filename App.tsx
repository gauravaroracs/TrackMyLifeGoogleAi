import React, { useState, useCallback } from 'react';
import { INITIAL_GOALS, generateChartData } from './constants';
import { Goal, ChartDataPoint } from './types';
import GoalCard from './components/GoalCard';
import DayPlanner from './components/DayPlanner';
import ProgressChart from './components/ProgressChart';
import GoalModal from './components/GoalModal';
import YearProgress from './components/YearProgress';
import WeeklyStats from './components/WeeklyStats';

// Declare confetti on window since we are using CDN
declare global {
  interface Window {
    confetti: any;
  }
}

const App: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS);
  const [chartData, setChartData] = useState<ChartDataPoint[]>(generateChartData());
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  const handleGoalComplete = useCallback((id: string, minutesSpent: number) => {
    // Trigger Confetti
    if (window.confetti) {
      window.confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#34d399', '#f472b6', '#ffffff']
      });
    }

    setGoals(prevGoals => 
      prevGoals.map(goal => {
        if (goal.id === id) {
          return {
            ...goal,
            accumulatedMinutesToday: goal.accumulatedMinutesToday + minutesSpent,
            isCompletedToday: true
          };
        }
        return goal;
      })
    );

    // Update Chart Data
    setChartData(prevData => {
      const newData = [...prevData];
      const lastDay = newData[newData.length - 1];
      lastDay.actual += 1.5; 
      return newData;
    });
  }, []);

  // CRUD Handlers
  const handleAddGoal = () => {
    setEditingGoal(null);
    setIsModalOpen(true);
  };

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleDeleteGoal = (id: string) => {
    if (confirm('Are you sure you want to delete this habit?')) {
      setGoals(prev => prev.filter(g => g.id !== id));
    }
  };

  const handleSaveGoal = (goalData: Partial<Goal>) => {
    if (editingGoal) {
      // Update existing
      setGoals(prev => prev.map(g => 
        g.id === editingGoal.id 
          ? { ...g, ...goalData } 
          : g
      ));
    } else {
      // Create new
      const newGoal: Goal = {
        id: Date.now().toString(),
        title: goalData.title!,
        category: goalData.category!,
        defaultDurationMinutes: goalData.defaultDurationMinutes!,
        accumulatedMinutesToday: 0,
        isCompletedToday: false
      };
      setGoals(prev => [...prev, newGoal]);
    }
    setIsModalOpen(false);
  };

  // Separate goals by category
  const studyGoals = goals.filter(g => g.category === 'Studies');
  const personalGoals = goals.filter(g => g.category === 'Personal');

  const totalProgress = goals.filter(g => g.isCompletedToday).length;
  const progressPercentage = goals.length > 0 ? Math.round((totalProgress / goals.length) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 pb-20 text-zinc-900">
      
      <DayPlanner goals={goals} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 space-y-12">
        
        {/* Welcome / Progress Header */}
        <div className="space-y-6">
          <div className="flex justify-between items-end">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-500 tracking-tight">
              Focus on the process.
            </h1>
            <button 
              onClick={handleAddGoal}
              className="hidden md:flex items-center gap-2 bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-zinc-700 transition-all shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              New Habit
            </button>
          </div>

          <div className="w-full bg-zinc-200 rounded-full h-2 border border-zinc-200 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-600 via-purple-500 to-emerald-500 h-2 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-zinc-500 text-sm flex justify-between">
            <span>{progressPercentage === 100 ? "All systems go. You crushed it." : `${progressPercentage}% completed`}</span>
            <span className="md:hidden text-indigo-600 cursor-pointer font-medium" onClick={handleAddGoal}>+ Add Habit</span>
          </p>
        </div>

        {/* Goal Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Goals */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Study Section */}
            <section>
              <h2 className="text-lg font-medium text-zinc-700 mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded bg-indigo-100 text-indigo-600 border border-indigo-200 text-xs">S</span>
                Studies
                <span className="text-zinc-400 text-sm ml-auto font-mono">{studyGoals.length} goals</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {studyGoals.map((goal, idx) => (
                  <GoalCard 
                    key={goal.id} 
                    goal={goal} 
                    index={idx}
                    onComplete={handleGoalComplete} 
                    onEdit={handleEditGoal}
                    onDelete={handleDeleteGoal}
                  />
                ))}
                {studyGoals.length === 0 && (
                  <div className="col-span-full py-8 text-center text-zinc-400 border border-dashed border-zinc-300 rounded-xl">
                    No study goals yet.
                  </div>
                )}
              </div>
            </section>

            {/* Personal Section */}
            <section>
              <h2 className="text-lg font-medium text-zinc-700 mb-4 flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded bg-emerald-100 text-emerald-600 border border-emerald-200 text-xs">P</span>
                Personal Life
                <span className="text-zinc-400 text-sm ml-auto font-mono">{personalGoals.length} goals</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {personalGoals.map((goal, idx) => (
                  <GoalCard 
                    key={goal.id} 
                    goal={goal} 
                    index={idx}
                    onComplete={handleGoalComplete} 
                    onEdit={handleEditGoal}
                    onDelete={handleDeleteGoal}
                  />
                ))}
                {personalGoals.length === 0 && (
                  <div className="col-span-full py-8 text-center text-zinc-400 border border-dashed border-zinc-300 rounded-xl">
                    No personal goals yet.
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Stats Dashboard */}
          <div className="lg:col-span-1 space-y-6">
            {/* Sticky container */}
            <div className="flex flex-col gap-6 sticky top-28">
              
              <YearProgress />
              
              <WeeklyStats completedCount={totalProgress} />

              <div className="bg-white rounded-2xl p-1 border border-zinc-200 shadow-sm">
                <div className="p-4">
                   <h2 className="text-lg font-medium text-zinc-800 mb-4">Long-term Growth</h2>
                   <ProgressChart data={chartData} />
                </div>
                
                <div className="mt-2 p-5 border-t border-zinc-100 bg-zinc-50/50 rounded-b-xl">
                  <h3 className="text-zinc-800 font-medium mb-2 text-sm">Atomic Principle</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed italic">
                    "You do not rise to the level of your goals. You fall to the level of your systems."
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-wider text-zinc-400">
                    <div className="h-px bg-zinc-200 flex-1"></div>
                    James Clear
                    <div className="h-px bg-zinc-200 flex-1"></div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      <footer className="border-t border-zinc-200 bg-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-zinc-400 text-xs">
          <p>&copy; {new Date().getFullYear()} Atomic Focus. Consistency is key.</p>
        </div>
      </footer>

      <GoalModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveGoal}
        editingGoal={editingGoal}
      />
    </div>
  );
};

export default App;