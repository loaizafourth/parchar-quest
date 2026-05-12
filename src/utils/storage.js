const STORAGE_KEY = 'parchar_user';

const defaultState = {
  xp: 0,
  completedChallenges: [],
  badges: [],
};

export function loadUserState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultState;
  } catch {
    return defaultState;
  }
}

export function saveUserState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}