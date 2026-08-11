import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { soundEffects } from '../utils/soundEffects';
import { storage } from '../utils/storage';
import confetti from 'canvas-confetti';

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  // Quiz Stage: 'setup' | 'playing' | 'results'
  const [quizStage, setQuizStage] = useState('setup');

  // Teams Setup
  const [teamAName, setTeamAName] = useState('Git Masters');
  const [teamBName, setTeamBName] = useState('Code Warriors');
  const [teamAMembers, setTeamAMembers] = useState('Arun, Karthik, Priya');
  const [teamBMembers, setTeamBMembers] = useState('Rahul, Santhosh, Divya');

  // Scores
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);

  // Gameplay Settings
  const [timerDuration, setTimerDuration] = useState(30); // 15, 30, 45, 0 (no timer)
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [turnMode, setTurnMode] = useState('alternating'); // 'alternating' | 'manual'

  // Question & Turn Progression
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // index 0..3
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [showAnswerReveal, setShowAnswerReveal] = useState(false);
  const [lastResult, setLastResult] = useState(null);

  // Complete Detailed History for Recharts & Analysis Table
  const [answersHistory, setAnswersHistory] = useState([]);

  // Session Recovery
  const [hasSavedSession, setHasSavedSession] = useState(false);
  const [savedSessionData, setSavedSessionData] = useState(null);

  const timerRef = useRef(null);

  // Check saved session on mount
  useEffect(() => {
    const saved = storage.getQuizSession();
    if (saved && saved.quizStage === 'playing') {
      setHasSavedSession(true);
      setSavedSessionData(saved);
    }
    const savedTeams = storage.getTeamPreferences();
    if (savedTeams) {
      if (savedTeams.teamA) {
        setTeamAName(savedTeams.teamA.name || 'Git Masters');
        setTeamAMembers(savedTeams.teamA.members || '');
      }
      if (savedTeams.teamB) {
        setTeamBName(savedTeams.teamB.name || 'Code Warriors');
        setTeamBMembers(savedTeams.teamB.members || '');
      }
    }
  }, []);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex] || QUIZ_QUESTIONS[0];

  // Alternating turn logic: Even index (0, 2, 4...) -> Team A; Odd index (1, 3, 5...) -> Team B
  const currentTeam = turnMode === 'alternating' 
    ? (currentQuestionIndex % 2 === 0 ? 'A' : 'B')
    : 'A';

  const currentTeamName = currentTeam === 'A' ? teamAName : teamBName;
  const currentTeamMembers = currentTeam === 'A' ? teamAMembers : teamBMembers;

  // Auto-persist active game to storage
  useEffect(() => {
    if (quizStage === 'playing') {
      storage.saveQuizSession({
        quizStage,
        teamAName,
        teamBName,
        teamAMembers,
        teamBMembers,
        teamAScore,
        teamBScore,
        timerDuration,
        turnMode,
        currentQuestionIndex,
        answersHistory,
      });
    }
  }, [
    quizStage,
    teamAName,
    teamBName,
    teamAMembers,
    teamBMembers,
    teamAScore,
    teamBScore,
    timerDuration,
    turnMode,
    currentQuestionIndex,
    answersHistory,
  ]);

  // Submit Answer Function
  const submitAnswer = useCallback((optionIndex, isTimeout = false) => {
    if (isAnswerSubmitted || showAnswerReveal) return;

    setIsAnswerSubmitted(true);
    setIsTimerActive(false);
    clearInterval(timerRef.current);

    const question = QUIZ_QUESTIONS[currentQuestionIndex];
    const isCorrect = !isTimeout && optionIndex === question.correctAnswer;
    const pointsEarned = isCorrect ? 1 : 0;

    setSelectedOption(optionIndex);

    // Play feedback sound
    if (isCorrect) {
      soundEffects.playCorrect();
      if (currentTeam === 'A') {
        setTeamAScore(prev => prev + 1);
      } else {
        setTeamBScore(prev => prev + 1);
      }
    } else {
      soundEffects.playWrong();
    }

    const timeSpent = timerDuration > 0 ? Math.max(0, timerDuration - timeRemaining) : 0;

    const resultRecord = {
      questionNumber: currentQuestionIndex + 1,
      id: question.id,
      question: question.question,
      category: question.category,
      difficulty: question.difficulty,
      team: currentTeam,
      teamName: currentTeamName,
      selectedOption: optionIndex,
      selectedText: optionIndex !== null && optionIndex !== undefined ? question.options[optionIndex] : 'No Answer (Timeout)',
      correctOption: question.correctAnswer,
      correctText: question.options[question.correctAnswer],
      isCorrect,
      isTimeout,
      points: pointsEarned,
      explanation: question.explanation,
      timeTaken: timeSpent,
    };

    setLastResult(resultRecord);
    setAnswersHistory(prev => [...prev, resultRecord]);
    setShowAnswerReveal(true);
  }, [
    isAnswerSubmitted,
    showAnswerReveal,
    currentQuestionIndex,
    currentTeam,
    currentTeamName,
    timerDuration,
    timeRemaining
  ]);

  // Timer Tick Engine
  useEffect(() => {
    if (quizStage !== 'playing' || !isTimerActive || timerDuration === 0 || showAnswerReveal) {
      clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          submitAnswer(null, true); // Timeout trigger
          return 0;
        }
        if (prev <= 5) {
          soundEffects.playTimerAlert();
        } else if (prev <= 10) {
          soundEffects.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [quizStage, isTimerActive, timerDuration, showAnswerReveal, submitAnswer]);

  // Start new quiz
  const startQuiz = () => {
    if (!teamAName.trim() || !teamBName.trim()) return;

    soundEffects.playClick();
    storage.saveTeamPreferences(
      { name: teamAName, members: teamAMembers },
      { name: teamBName, members: teamBMembers }
    );

    setTeamAScore(0);
    setTeamBScore(0);
    setCurrentQuestionIndex(0);
    setAnswersHistory([]);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowAnswerReveal(false);
    setLastResult(null);

    setTimeRemaining(timerDuration);
    setIsTimerActive(timerDuration > 0);
    setQuizStage('playing');
    setHasSavedSession(false);
  };

  // Resume saved session
  const resumeSession = () => {
    if (!savedSessionData) return;
    soundEffects.playClick();
    setTeamAName(savedSessionData.teamAName);
    setTeamBName(savedSessionData.teamBName);
    setTeamAMembers(savedSessionData.teamAMembers || '');
    setTeamBMembers(savedSessionData.teamBMembers || '');
    setTeamAScore(savedSessionData.teamAScore || 0);
    setTeamBScore(savedSessionData.teamBScore || 0);
    setTimerDuration(savedSessionData.timerDuration || 30);
    setTurnMode(savedSessionData.turnMode || 'alternating');
    setCurrentQuestionIndex(savedSessionData.currentQuestionIndex || 0);
    setAnswersHistory(savedSessionData.answersHistory || []);

    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowAnswerReveal(false);
    setLastResult(null);

    setTimeRemaining(savedSessionData.timerDuration || 30);
    setIsTimerActive((savedSessionData.timerDuration || 30) > 0);
    setQuizStage('playing');
    setHasSavedSession(false);
  };

  const dismissSavedSession = () => {
    storage.clearQuizSession();
    setHasSavedSession(false);
    setSavedSessionData(null);
  };

  // Next Question or Finish Quiz
  const nextQuestion = () => {
    soundEffects.playClick();
    if (currentQuestionIndex + 1 >= totalQuestions) {
      // Quiz Complete
      finishQuiz();
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setShowAnswerReveal(false);
      setLastResult(null);
      setTimeRemaining(timerDuration);
      setIsTimerActive(timerDuration > 0);
    }
  };

  // Finish quiz and trigger confetti
  const finishQuiz = () => {
    storage.clearQuizSession();
    setQuizStage('results');
    setIsTimerActive(false);

    // Save result to completed storage
    storage.saveCompletedResult({
      teamAName,
      teamBName,
      teamAScore,
      teamBScore,
      totalQuestions,
      answersHistory,
    });

    // Sound and Confetti
    soundEffects.playVictory();
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 350);
    } catch (e) {}
  };

  // Restart Quiz
  const restartQuiz = (keepNames = true) => {
    soundEffects.playClick();
    storage.clearQuizSession();
    if (!keepNames) {
      setTeamAName('Git Masters');
      setTeamBName('Code Warriors');
      setTeamAMembers('');
      setTeamBMembers('');
    }
    setTeamAScore(0);
    setTeamBScore(0);
    setCurrentQuestionIndex(0);
    setAnswersHistory([]);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowAnswerReveal(false);
    setLastResult(null);
    setQuizStage('setup');
  };

  // Calculate winner
  const getWinner = () => {
    if (teamAScore > teamBScore) return { winner: 'A', name: teamAName, score: teamAScore, runnerUp: teamBName, runnerUpScore: teamBScore, diff: teamAScore - teamBScore };
    if (teamBScore > teamAScore) return { winner: 'B', name: teamBName, score: teamBScore, runnerUp: teamAName, runnerUpScore: teamAScore, diff: teamBScore - teamAScore };
    return { winner: 'draw', name: "It's a Draw!", score: teamAScore, runnerUp: null, runnerUpScore: teamBScore, diff: 0 };
  };

  return (
    <QuizContext.Provider
      value={{
        quizStage,
        setQuizStage,
        teamAName,
        setTeamAName,
        teamBName,
        setTeamBName,
        teamAMembers,
        setTeamAMembers,
        teamBMembers,
        setTeamBMembers,
        teamAScore,
        teamBScore,
        timerDuration,
        setTimerDuration,
        timeRemaining,
        isTimerActive,
        turnMode,
        setTurnMode,
        currentQuestionIndex,
        currentQuestion,
        totalQuestions,
        currentTeam,
        currentTeamName,
        currentTeamMembers,
        selectedOption,
        isAnswerSubmitted,
        showAnswerReveal,
        lastResult,
        answersHistory,
        hasSavedSession,
        savedSessionData,
        startQuiz,
        resumeSession,
        dismissSavedSession,
        submitAnswer,
        nextQuestion,
        restartQuiz,
        getWinner,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => useContext(QuizContext);
