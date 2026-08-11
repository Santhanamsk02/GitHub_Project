import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { useTheme } from '../../context/ThemeContext';
import { 
  Trophy, 
  Swords, 
  Users, 
  Clock, 
  Play, 
  RotateCcw, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2,
  Tv
} from 'lucide-react';
import { soundEffects } from '../../utils/soundEffects';
import { motion } from 'framer-motion';

export const QuizSetup = () => {
  const {
    teamAName,
    setTeamAName,
    teamBName,
    setTeamBName,
    teamAMembers,
    setTeamAMembers,
    teamBMembers,
    setTeamBMembers,
    timerDuration,
    setTimerDuration,
    startQuiz,
    hasSavedSession,
    resumeSession,
    dismissSavedSession
  } = useQuiz();

  const { isProjectorMode, toggleProjectorMode } = useTheme();

  const timerOptions = [
    { label: '15 Seconds', value: 15 },
    { label: '30 Seconds (Default)', value: 30 },
    { label: '45 Seconds', value: 45 },
    { label: 'No Timer', value: 0 },
  ];

  const canStart = teamAName.trim().length > 0 && teamBName.trim().length > 0;

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4">
      
      {/* Resume Previous Session Banner (if detected) */}
      {hasSavedSession && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-5 rounded-2xl bg-github-dark border border-git-orange/50 shadow-glow-orange flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-git-orange/20 text-git-orange">
              <RotateCcw className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-white">
                In-Progress Quiz Session Found
              </h4>
              <p className="text-xs text-github-muted">
                Would you like to resume your previous team match where you left off?
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={resumeSession}
              className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-git-orange text-white font-bold text-xs shadow-md hover:bg-red-600 transition-colors"
            >
              Resume Quiz
            </button>
            <button
              onClick={dismissSavedSession}
              className="flex-1 sm:flex-none px-3 py-2 rounded-xl bg-github-card text-github-muted hover:text-white border border-github-border text-xs transition-colors"
            >
              Discard
            </button>
          </div>
        </motion.div>
      )}

      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-git-orange/15 text-git-orange border border-git-orange/30 text-xs font-bold uppercase tracking-wider mb-3 shadow-glow-orange">
          <Swords className="w-4 h-4" /> Team Battle Arena
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Git Battle Arena
        </h2>
        <p className="text-base sm:text-lg text-github-muted mt-2 font-medium">
          Team vs Team — Who knows Git better?
        </p>
        <p className="text-xs text-github-muted/80 mt-1">
          30 questions total (15 questions per team alternating automatically).
        </p>
      </div>

      {/* Two Team Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-8">
        
        {/* TEAM A CARD */}
        <div className="rounded-2xl bg-github-dark/90 border-2 border-github-accent/40 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden shadow-glow-blue">
          <div className="absolute top-0 right-0 w-32 h-32 bg-github-accent/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-github-accent/20 border border-github-accent/40 flex items-center justify-center text-github-accent font-black text-xl">
              A
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-github-accent font-bold">
                Challenger 1
              </span>
              <h3 className="text-xl font-bold text-white">TEAM A</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-github-text mb-1.5">
                Team A Name <span className="text-git-red">*</span>
              </label>
              <input
                type="text"
                value={teamAName}
                onChange={(e) => setTeamAName(e.target.value)}
                placeholder="e.g. Git Masters"
                className="w-full px-4 py-3 rounded-xl bg-github-darkest border border-github-border text-white text-sm font-semibold placeholder-github-muted focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-github-muted mb-1.5">
                Team A Members <span className="text-xs font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                value={teamAMembers}
                onChange={(e) => setTeamAMembers(e.target.value)}
                placeholder="e.g. Arun, Karthik, Priya"
                className="w-full px-4 py-3 rounded-xl bg-github-darkest border border-github-border text-white text-xs sm:text-sm placeholder-github-muted focus:outline-none focus:border-github-accent transition-all"
              />
            </div>
          </div>
        </div>

        {/* TEAM B CARD */}
        <div className="rounded-2xl bg-github-dark/90 border-2 border-github-purpleBright/40 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden shadow-glow-purple">
          <div className="absolute top-0 right-0 w-32 h-32 bg-github-purpleBright/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-github-purple/20 border border-github-purpleBright/40 flex items-center justify-center text-github-purpleBright font-black text-xl">
              B
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-github-purpleBright font-bold">
                Challenger 2
              </span>
              <h3 className="text-xl font-bold text-white">TEAM B</h3>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-github-text mb-1.5">
                Team B Name <span className="text-git-red">*</span>
              </label>
              <input
                type="text"
                value={teamBName}
                onChange={(e) => setTeamBName(e.target.value)}
                placeholder="e.g. Code Warriors"
                className="w-full px-4 py-3 rounded-xl bg-github-darkest border border-github-border text-white text-sm font-semibold placeholder-github-muted focus:outline-none focus:border-github-purpleBright focus:ring-1 focus:ring-github-purpleBright transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-github-muted mb-1.5">
                Team B Members <span className="text-xs font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                value={teamBMembers}
                onChange={(e) => setTeamBMembers(e.target.value)}
                placeholder="e.g. Rahul, Santhosh, Divya"
                className="w-full px-4 py-3 rounded-xl bg-github-darkest border border-github-border text-white text-xs sm:text-sm placeholder-github-muted focus:outline-none focus:border-github-purpleBright transition-all"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Match Configuration Card */}
      <div className="rounded-2xl bg-github-dark/80 border border-github-border p-6 sm:p-8 mb-8 backdrop-blur-md">
        <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
          <Clock className="w-4 h-4 text-git-orange" /> Quiz Settings & Timer
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {timerOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                soundEffects.playClick();
                setTimerDuration(opt.value);
              }}
              className={`p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all text-center ${
                timerDuration === opt.value
                  ? 'bg-git-orange/20 border-git-orange text-git-orange shadow-glow-orange font-bold'
                  : 'bg-github-card border-github-border text-github-muted hover:text-white hover:border-github-borderLight'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Projector Mode Helper */}
        <div className="mt-6 pt-5 border-t border-github-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-github-muted">
          <div className="flex items-center gap-2">
            <Tv className="w-4 h-4 text-github-accent" />
            <span>Presenting on a classroom screen or projector?</span>
          </div>
          <button
            onClick={toggleProjectorMode}
            className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
              isProjectorMode
                ? 'bg-github-purple/30 text-github-purpleBright border-github-purple'
                : 'bg-github-card text-github-text border-github-border hover:bg-github-border'
            }`}
          >
            {isProjectorMode ? 'Projector Mode Active (Large Text)' : 'Enable Projector Mode'}
          </button>
        </div>
      </div>

      {/* Start Button */}
      <div className="text-center">
        <button
          onClick={startQuiz}
          disabled={!canStart}
          className={`w-full sm:w-auto min-w-[280px] px-8 py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-xl ${
            canStart
              ? 'bg-gradient-to-r from-git-orange via-red-500 to-orange-500 hover:scale-105 text-white shadow-glow-orange cursor-pointer'
              : 'bg-github-border text-github-muted cursor-not-allowed opacity-50'
          }`}
        >
          <Play className="w-6 h-6 fill-white" />
          <span>START QUIZ NOW</span>
        </button>

        {!canStart && (
          <p className="text-xs text-git-red mt-2">
            Please enter both Team A and Team B names to start the quiz.
          </p>
        )}
      </div>

    </div>
  );
};
