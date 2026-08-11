import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell, 
  CartesianGrid 
} from 'recharts';

export const ScoreChart = () => {
  const {
    teamAName,
    teamBName,
    teamAScore,
    teamBScore,
    answersHistory,
  } = useQuiz();

  const teamAAttempted = answersHistory.filter(a => a.team === 'A').length || 15;
  const teamBAttempted = answersHistory.filter(a => a.team === 'B').length || 15;

  const data = [
    {
      name: teamAName,
      team: 'Team A',
      score: teamAScore,
      maxScore: teamAAttempted,
      accuracy: Math.round((teamAScore / (teamAAttempted || 1)) * 100),
      color: '#58a6ff',
    },
    {
      name: teamBName,
      team: 'Team B',
      score: teamBScore,
      maxScore: teamBAttempted,
      accuracy: Math.round((teamBScore / (teamBAttempted || 1)) * 100),
      color: '#a371f7',
    },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload;
      return (
        <div className="p-3 rounded-xl bg-github-darkest border border-github-border text-xs shadow-xl space-y-1">
          <p className="font-bold text-white text-sm">{d.name} ({d.team})</p>
          <p className="text-github-accent">Score: <strong className="text-white">{d.score}</strong> / {d.maxScore}</p>
          <p className="text-github-greenBright">Accuracy: <strong className="text-white">{d.accuracy}%</strong></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full rounded-2xl bg-github-dark/80 border border-github-border p-6 sm:p-8 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Final Team Scores Comparison
          </h3>
          <p className="text-xs text-github-muted">
            Total correct answers out of 15 questions per team
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-github-accent" />
            <span className="text-white">{teamAName} ({teamAScore} pts)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-github-purpleBright" />
            <span className="text-white">{teamBName} ({teamBScore} pts)</span>
          </div>
        </div>
      </div>

      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#8b949e" 
              fontSize={12} 
              tickLine={false}
              axisLine={{ stroke: '#30363d' }}
            />
            <YAxis 
              domain={[0, 15]} 
              stroke="#8b949e" 
              fontSize={12} 
              tickLine={false}
              axisLine={{ stroke: '#30363d' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="score" 
              radius={[8, 8, 0, 0]} 
              animationDuration={1200}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
