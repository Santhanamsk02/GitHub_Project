import React from 'react';
import { useQuiz } from '../../context/QuizContext';
import { QuizSetup } from './QuizSetup';
import { ScoreBoard } from './ScoreBoard';
import { QuizHeader } from './QuizHeader';
import { QuestionCard } from './QuestionCard';
import { AnswerReveal } from './AnswerReveal';
import { FinalResults } from './FinalResults';

export const QuizArena = () => {
  const { quizStage, showAnswerReveal } = useQuiz();

  if (quizStage === 'setup') {
    return <QuizSetup />;
  }

  if (quizStage === 'results') {
    return <FinalResults />;
  }

  // Active playing stage
  return (
    <section className="max-w-5xl mx-auto py-6 sm:py-10 px-4">
      {/* 1. Live Match Scoreboard & Turn Announcer */}
      <ScoreBoard />

      {/* 2. Question Progress & Timer Header */}
      <QuizHeader />

      {/* 3. Question Card OR Answer Reveal State */}
      {showAnswerReveal ? (
        <AnswerReveal />
      ) : (
        <QuestionCard />
      )}
    </section>
  );
};
