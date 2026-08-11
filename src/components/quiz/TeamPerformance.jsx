import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { CheckCircle, XCircle, Target, Award, BarChart3 } from 'lucide-react';
import { QUIZ_CATEGORIES } from '../../data/quizQuestions';

export const TeamPerformance = () => {
  const {
    teamAName,
    teamBName,
    teamAScore,
    teamBScore,
    answersHistory,
  } = useQuiz();

  const teamAAnswers = answersHistory.filter(a => a.team === 'A');
  const teamBAnswers = answersHistory.filter(a => a.team === 'B');

  const teamAAttempted = teamAAnswers.length || 15;
  const teamBAttempted = teamBAnswers.length || 15;

  const teamACorrect = teamAScore;
  const teamAIncorrect = teamAAttempted - teamACorrect;
  const teamAAccuracy = teamAAttempted > 0 ? ((teamACorrect / teamAAttempted) * 100).toFixed(1) : 0;

  const teamBCorrect = teamBScore;
  const teamBIncorrect = teamBAttempted - teamBCorrect;
  const teamBAccuracy = teamBAttempted > 0 ? ((teamBCorrect / teamBAttempted) * 100).toFixed(1) : 0;

  // Calculate category breakdowns
  const categoryStats = QUIZ_CATEGORIES.map(category => {
    const questionsInCat = answersHistory.filter(a => a.category === category);
    const teamACat = questionsInCat.filter(a => a.team === 'A');
    const teamBCat = questionsInCat.filter(a => a.team === 'B');

    const teamACorrectCat = teamACat.filter(a => a.isCorrect).length;
    const teamBCorrectCat = teamBCat.filter(a => a.isCorrect).length;

    const teamAPercent = teamACat.length > 0 ? Math.round((teamACorrectCat / teamACat.length) * 100) : null;
    const teamBPercent = teamBCat.length > 0 ? Math.round((teamBCorrectCat / teamBCat.length) * 100) : null;

    return {
      category,
      total: questionsInCat.length,
      teamAPercent,
      teamBPercent,
      teamACount: `${teamACorrectCat}/${teamACat.length}`,
      teamBCount: `${teamBCorrectCat}/${teamBCat.length}`,
    };
  }).filter(c => c.total > 0);

  return (
    <div className="space-y-8">
      
      {/* 2 Team Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* TEAM A PERFORMANCE */}
        <div className="rounded-2xl bg-github-dark/90 border-2 border-github-accent/40 p-6 sm:p-8 backdrop-blur-xl shadow-glow-blue">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-github-accent/20 border border-github-accent/40 flex items-center justify-center font-black text-github-accent text-lg">
                A
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-github-accent">
                  TEAM PERFORMANCE
                </span>
                <h4 className="text-xl font-bold text-white">
                  {teamAName}
                </h4>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-white font-mono">{teamAScore} / {teamAAttempted}</span>
              <span className="text-xs text-github-muted block">Final Points</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6 text-center">
            <div className="p-3 rounded-xl bg-github-card/60 border border-github-border">
              <span className="text-xs text-github-muted block mb-1">Attempted</span>
              <span className="text-lg font-bold text-white font-mono">{teamAAttempted}</span>
            </div>
            <div className="p-3 rounded-xl bg-github-green/10 border border-github-green/30">
              <span className="text-xs text-github-greenBright block mb-1">Correct</span>
              <span className="text-lg font-bold text-github-greenBright font-mono">{teamACorrect}</span>
            </div>
            <div className="p-3 rounded-xl bg-git-red/10 border border-git-red/30">
              <span className="text-xs text-git-red block mb-1">Incorrect</span>
              <span className="text-lg font-bold text-git-red font-mono">{teamAIncorrect}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-github-muted mb-1.5">
              <span>Overall Accuracy Rate</span>
              <span className="text-white font-mono">{teamAAccuracy}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-github-card border border-github-border overflow-hidden">
              <div 
                className="h-full bg-github-accent rounded-full transition-all duration-700" 
                style={{ width: `${teamAAccuracy}%` }} 
              />
            </div>
          </div>
        </div>

        {/* TEAM B PERFORMANCE */}
        <div className="rounded-2xl bg-github-dark/90 border-2 border-github-purpleBright/40 p-6 sm:p-8 backdrop-blur-xl shadow-glow-purple">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-github-purple/20 border border-github-purpleBright/40 flex items-center justify-center font-black text-github-purpleBright text-lg">
                B
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-github-purpleBright">
                  TEAM PERFORMANCE
                </span>
                <h4 className="text-xl font-bold text-white">
                  {teamBName}
                </h4>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-white font-mono">{teamBScore} / {teamBAttempted}</span>
              <span className="text-xs text-github-muted block">Final Points</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6 text-center">
            <div className="p-3 rounded-xl bg-github-card/60 border border-github-border">
              <span className="text-xs text-github-muted block mb-1">Attempted</span>
              <span className="text-lg font-bold text-white font-mono">{teamBAttempted}</span>
            </div>
            <div className="p-3 rounded-xl bg-github-green/10 border border-github-green/30">
              <span className="text-xs text-github-greenBright block mb-1">Correct</span>
              <span className="text-lg font-bold text-github-greenBright font-mono">{teamBCorrect}</span>
            </div>
            <div className="p-3 rounded-xl bg-git-red/10 border border-git-red/30">
              <span className="text-xs text-git-red block mb-1">Incorrect</span>
              <span className="text-lg font-bold text-git-red font-mono">{teamBIncorrect}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-github-muted mb-1.5">
              <span>Overall Accuracy Rate</span>
              <span className="text-white font-mono">{teamBAccuracy}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-github-card border border-github-border overflow-hidden">
              <div 
                className="h-full bg-github-purpleBright rounded-full transition-all duration-700" 
                style={{ width: `${teamBAccuracy}%` }} 
              />
            </div>
          </div>
        </div>

      </div>

      {/* Category Performance Breakdown */}
      <div className="rounded-2xl bg-github-dark/80 border border-github-border p-6 sm:p-8 backdrop-blur-md">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-5 h-5 text-git-orange" />
          <h4 className="text-lg font-bold text-white">
            Topic & Category Mastery Analysis
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categoryStats.map((cat, i) => (
            <div key={i} className="p-4 rounded-xl bg-github-card/40 border border-github-border/60 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white text-sm">
                  {cat.category}
                </span>
                <span className="text-xs text-github-muted">
                  {cat.total} Questions
                </span>
              </div>

              {/* Team A bar in category */}
              {cat.teamAPercent !== null && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-github-accent">{teamAName}</span>
                    <span className="font-mono text-white">{cat.teamAPercent}% ({cat.teamACount})</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-github-darkest overflow-hidden">
                    <div className="h-full bg-github-accent rounded-full" style={{ width: `${cat.teamAPercent}%` }} />
                  </div>
                </div>
              )}

              {/* Team B bar in category */}
              {cat.teamBPercent !== null && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-github-purpleBright">{teamBName}</span>
                    <span className="font-mono text-white">{cat.teamBPercent}% ({cat.teamBCount})</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-github-darkest overflow-hidden">
                    <div className="h-full bg-github-purpleBright rounded-full" style={{ width: `${cat.teamBPercent}%` }} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
