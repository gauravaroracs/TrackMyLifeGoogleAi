import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface WeeklyStatsProps {
  completedCount: number;
}

const WeeklyStats: React.FC<WeeklyStatsProps> = ({ completedCount }) => {
  // Generate data for previous 6 days + Today
  // Note: In a real app, this would come from a database. 
  // Here we randomize past days to visualize the concept.
  const data = React.useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const todayIndex = new Date().getDay();
    
    const result = [];
    for (let i = 6; i > 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      result.push({
        day: days[d.getDay()],
        goals: Math.floor(Math.random() * 5), // Random 0-4 goals for past days
        isToday: false
      });
    }
    // Add today
    result.push({
      day: days[todayIndex],
      goals: completedCount,
      isToday: true
    });
    return result;
  }, [completedCount]);

  return (
    <div className="glass-panel rounded-2xl p-5 border border-zinc-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Weekly Consistency</h3>
        <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">Last 7 Days</span>
      </div>
      
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis 
              dataKey="day" 
              stroke="#a1a1aa" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
            />
            <Tooltip 
              cursor={{fill: '#f4f4f5'}}
              contentStyle={{ backgroundColor: '#fff', borderColor: '#e4e4e7', borderRadius: '8px', fontSize: '12px', padding: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
              itemStyle={{ color: '#18181b' }}
              labelStyle={{ color: '#71717a', marginBottom: '4px' }}
            />
            <Bar dataKey="goals" radius={[4, 4, 4, 4]} barSize={20}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.isToday ? '#4f46e5' : '#e4e4e7'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyStats;