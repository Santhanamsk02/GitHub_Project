/**
 * LocalStorage Session Persistence for Git Seminar
 */

const STORAGE_KEY_QUIZ_SESSION = 'git_seminar_quiz_session';
const STORAGE_KEY_SAVED_TEAMS = 'git_seminar_teams';
const STORAGE_KEY_RESULTS_HISTORY = 'git_seminar_results_history';

export const storage = {
  // Save active quiz state in case of page reload
  saveQuizSession: (state) => {
    try {
      localStorage.setItem(STORAGE_KEY_QUIZ_SESSION, JSON.stringify({
        ...state,
        timestamp: Date.now()
      }));
    } catch (e) {
      console.warn('Failed to save session to localStorage', e);
    }
  },

  // Get active quiz session if available
  getQuizSession: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY_QUIZ_SESSION);
      if (!data) return null;
      const parsed = JSON.parse(data);
      // Valid for 24 hours
      if (Date.now() - parsed.timestamp > 24 * 60 * 60 * 1000) {
        localStorage.removeItem(STORAGE_KEY_QUIZ_SESSION);
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  },

  // Clear active quiz session
  clearQuizSession: () => {
    try {
      localStorage.removeItem(STORAGE_KEY_QUIZ_SESSION);
    } catch (e) {}
  },

  // Remember team names for next play
  saveTeamPreferences: (teamA, teamB) => {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED_TEAMS, JSON.stringify({ teamA, teamB }));
    } catch (e) {}
  },

  getTeamPreferences: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SAVED_TEAMS);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  // Store completed game result history
  saveCompletedResult: (result) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY_RESULTS_HISTORY) || '[]');
      existing.unshift({
        ...result,
        completedAt: new Date().toISOString()
      });
      // keep latest 10
      localStorage.setItem(STORAGE_KEY_RESULTS_HISTORY, JSON.stringify(existing.slice(0, 10)));
    } catch (e) {}
  },

  getCompletedResults: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY_RESULTS_HISTORY) || '[]');
    } catch (e) {
      return [];
    }
  }
};
