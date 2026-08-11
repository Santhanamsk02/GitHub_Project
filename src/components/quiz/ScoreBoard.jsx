import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { Trophy, Swords, Zap, Users, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const ScoreBoard = () => {
  const {
    teamAName,
    teamBName,
    teamAMembers,
    teamBMembers,
    teamAScore,
    teamBScore,
    currentTeam,
    currentQuestionIndex,
    totalQuestions,
  } = useQuiz();

  const isTeamATurn = currentTeam === 'A';

  return (
    <div className="w-full mb-8">
      {/* Live Match Turn Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        
        {/* TEAM A SCORE CARD */}
        <motion.div
          animate={{
            scale: isTeamATurn ? 1.02 : 0.98,
            opacity: isTeamATurn ? 1 : 0.75,
          }}
          transition={{ duration: 0.25 }}
          className={`relative rounded-2xl p-4 sm:p-5 border-2 transition-all backdrop-blur-xl ${
            isTeamATurn
              ? 'bg-github-dark border-github-accent shadow-glow-blue'
              : 'bg-github-darkest/80 border-github-border'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-github-accent/20 border border-github-accent/40 flex items-center justify-center font-black text-github-accent text-lg">
                A
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-github-accent">
                  TEAM A
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white truncate max-w-[150px] sm:max-w-[200px]">
                  {teamAName}
                </h4>
                {teamAMembers && (
                  <p className="text-[11px] text-github-muted truncate max-w-[150px] sm:max-w-[200px]">
                    {teamAMembers}
                  </p>
                )}
              </div>
            </div>

            {/* Score Pill */}
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                {teamAScore}
              </span>
              <span className="text-[10px] text-github-muted block font-semibold">
                POINTS
              </span>
            </div>
          </div>

          {isTeamATurn && (
            <div className="mt-2 pt-2 border-t border-github-accent/30 flex items-center justify-between text-[11px] text-github-accent font-bold">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-github-accent" /> ACTIVE TURN
              </span>
              <span className="animate-pulse">● Answering Now</span>
            </div>
          )}
        </motion.div>

        {/* CENTER TURN ANNOUNCER */}
        <div className="rounded-2xl bg-github-card/90 border border-github-border p-4 text-center backdrop-blur-xl shadow-lg">
          <span className="text-[11px] font-mono uppercase tracking-widest text-github-muted block font-semibold mb-1">
            CURRENT TURN
          </span>
          <motion.div
            key={currentTeam}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-black text-base sm:text-lg uppercase tracking-tight shadow-md ${
              isTeamATurn
                ? 'bg-github-accent text-github-darkest shadow-glow-blue'
                : 'bg-github-purpleBright text-white shadow-glow-purple'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>{isTeamATurn ? teamAName : teamBName}</span>
          </motion.div>

          <div className="text-xs font-mono text-github-muted mt-2">
            Question <span className="text-white font-bold">{currentQuestionIndex + 1}</span> of {totalQuestions}
          </div>
        </div>

        {/* TEAM B SCORE CARD */}
        <motion.div
          animate={{
            scale: !isTeamATurn ? 1.02 : 0.98,
            opacity: !isTeamATurn ? 1 : 0.75,
          }}
          transition={{ duration: 0.25 }}
          className={`relative rounded-2xl p-4 sm:p-5 border-2 transition-all backdrop-blur-xl ${
            !isTeamATurn
              ? 'bg-github-dark border-github-purpleBright shadow-glow-purple'
              : 'bg-github-darkest/80 border-github-border'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-github-purple/20 border border-github-purpleBright/40 flex items-center justify-center font-black text-github-purpleBright text-lg">
                B
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-github-purpleBright">
                  TEAM B
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white truncate max-w-[150px] sm:max-w-[200px]">
                  {teamBName}
                </h4>
                {teamBMembers && (
                  <p className="text-[11px] text-github-muted truncate max-w-[150px] sm:max-w-[200px]">
                    {teamBMembers}
                  </p>
                )}
              </div>
            </div>

            {/* Score Pill */}
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                {teamBScore}
              </span>
              <span className="text-[10px] text-github-muted block font-semibold">
                POINTS
              </span>
            </div>
          </div>

          {!isTeamATurn && (
            <div className="mt-2 pt-2 border-t border-github-purpleBright/30 flex items-center justify-between text-[11px] text-github-purpleBright font-bold">
              <span className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-github-purpleBright" /> ACTIVE TURN
              </span>
              <span className="animate-pulse">● Answering Now</span>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
};
