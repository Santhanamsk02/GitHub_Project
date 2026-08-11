import React, { useState, useMemo } from 'react';
import { useQuiz } from '../../context/QuizContext';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ChevronDown, 
  ChevronUp, 
  Filter, 
  Table,
  Terminal,
  Bookmark
} from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';

export const QuestionAnalysis = () => {
  const { answersHistory, teamAName, teamBName } = useQuiz();
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'teamA' | 'teamB' | 'correct' | 'wrong'
  const [expandedId, setExpandedId] = useState(null);

  const optionLetters = ['A', 'B', 'C', 'D'];

  const filteredHistory = useMemo(() => {
    return answersHistory.filter(item => {
      if (filterMode === 'teamA') return item.team === 'A';
      if (filterMode === 'teamB') return item.team === 'B';
      if (filterMode === 'correct') return item.isCorrect;
      if (filterMode === 'wrong') return !item.isCorrect;
      return true;
    });
  }, [answersHistory, filterMode]);

  const toggleExpand = (id) => {
    soundEffects.playClick();
    setExpandedId(prev => (prev === id ? null : id));
  };

  const filterOptions = [
    { id: 'all', label: `All (${answersHistory.length})` },
    { id: 'teamA', label: `${teamAName}` },
    { id: 'teamB', label: `${teamBName}` },
    { id: 'correct', label: `Correct (${answersHistory.filter(a => a.isCorrect).length})` },
    { id: 'wrong', label: `Incorrect (${answersHistory.filter(a => !a.isCorrect).length})` },
  ];

  return (
    <div className="w-full rounded-2xl bg-github-dark/90 border border-github-border p-6 sm:p-8 backdrop-blur-xl shadow-xl">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-github-border/60">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-github-accent font-bold mb-1">
            <Table className="w-4 h-4" /> Full Audit Log
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Question-by-Question Analysis
          </h3>
          <p className="text-xs text-github-muted mt-1">
            Click any question row to inspect the full question prompt and technical explanation.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {filterOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => {
                soundEffects.playClick();
                setFilterMode(opt.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filterMode === opt.id
                  ? 'bg-github-accent text-github-darkest font-bold shadow-glow-blue'
                  : 'bg-github-card text-github-muted hover:text-white border border-github-border'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-github-border text-[11px] font-mono uppercase tracking-wider text-github-muted bg-github-card/40">
              <th className="py-3 px-3">#</th>
              <th className="py-3 px-3">Team</th>
              <th className="py-3 px-3">Question</th>
              <th className="py-3 px-3">Your Ans</th>
              <th className="py-3 px-3">Correct Ans</th>
              <th className="py-3 px-3 text-center">Result</th>
              <th className="py-3 px-3 text-right">Points</th>
              <th className="py-3 px-3 text-center">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-github-border/40">
            {filteredHistory.map((item) => {
              const isExpanded = expandedId === item.questionNumber;
              const isTeamA = item.team === 'A';

              return (
                <React.Fragment key={item.questionNumber}>
                  <tr
                    onClick={() => toggleExpand(item.questionNumber)}
                    className="hover:bg-github-card/50 cursor-pointer transition-colors"
                  >
                    {/* # */}
                    <td className="py-3.5 px-3 font-mono font-bold text-white">
                      Q{item.questionNumber}
                    </td>

                    {/* Team */}
                    <td className="py-3.5 px-3 font-semibold">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        isTeamA 
                          ? 'bg-github-accent/15 text-github-accent border border-github-accent/30' 
                          : 'bg-github-purple/15 text-github-purpleBright border border-github-purple/30'
                      }`}>
                        {item.teamName}
                      </span>
                    </td>

                    {/* Question summary */}
                    <td className="py-3.5 px-3 max-w-[220px] truncate text-github-text font-medium">
                      {item.question}
                    </td>

                    {/* Selected Answer */}
                    <td className="py-3.5 px-3 font-mono">
                      {item.selectedOption !== null && item.selectedOption !== undefined ? (
                        <span className={`font-bold ${item.isCorrect ? 'text-github-greenBright' : 'text-git-red'}`}>
                          {optionLetters[item.selectedOption]}
                        </span>
                      ) : (
                        <span className="text-github-muted italic">Timeout</span>
                      )}
                    </td>

                    {/* Correct Answer */}
                    <td className="py-3.5 px-3 font-mono font-bold text-github-greenBright">
                      {optionLetters[item.correctOption]}
                    </td>

                    {/* Result Badge */}
                    <td className="py-3.5 px-3 text-center">
                      {item.isCorrect ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-github-green/20 text-github-greenBright border border-github-green/40">
                          <CheckCircle2 className="w-3 h-3" /> Correct
                        </span>
                      ) : item.isTimeout ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-git-orange/20 text-git-orange border border-git-orange/40">
                          <Clock className="w-3 h-3" /> Timeout
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-git-red/20 text-git-red border border-git-red/40">
                          <XCircle className="w-3 h-3" /> Wrong
                        </span>
                      )}
                    </td>

                    {/* Points */}
                    <td className="py-3.5 px-3 text-right font-mono font-bold">
                      <span className={item.isCorrect ? 'text-github-greenBright' : 'text-github-muted'}>
                        +{item.points}
                      </span>
                    </td>

                    {/* Expand Arrow */}
                    <td className="py-3.5 px-3 text-center text-github-muted">
                      {isExpanded ? <ChevronUp className="w-4 h-4 inline" /> : <ChevronDown className="w-4 h-4 inline" />}
                    </td>
                  </tr>

                  {/* Expanded Row: Full Question + Technical Explanation */}
                  {isExpanded && (
                    <tr className="bg-github-darkest/90 border-b border-github-border">
                      <td colSpan={8} className="p-4 sm:p-6 space-y-3">
                        <div className="flex items-center justify-between text-xs text-github-muted">
                          <span className="flex items-center gap-1.5 font-semibold text-github-accent">
                            <Bookmark className="w-3.5 h-3.5" /> {item.category} • {item.difficulty} Level
                          </span>
                          <span>Time taken: {item.timeTaken || 0}s</span>
                        </div>

                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-white mb-1">
                            {item.question}
                          </h4>
                          <p className="text-xs text-github-muted">
                            Correct: <strong className="text-github-greenBright">{optionLetters[item.correctOption]}. {item.correctText}</strong>
                          </p>
                        </div>

                        <div className="p-3.5 rounded-xl bg-github-card/60 border border-github-border text-xs text-github-text leading-relaxed">
                          <div className="font-semibold text-github-accent flex items-center gap-1 mb-1">
                            <Terminal className="w-3.5 h-3.5" /> Technical Explanation:
                          </div>
                          {item.explanation}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
