const STORAGE_KEY = 'english_master_progress_v1';
const PROFILE_KEY = 'inges_user_profile_v1';

const DEFAULT_PROGRESS = {
  completedTenses: [],
  exercisesDone: 0,
  streakDays: 1,
  lastVisit: new Date().toISOString().slice(0, 10)
};

const DEFAULT_PROFILE = {
  userName: '',
  userAvatarColor: '#0487D2',
  dailyGoal: 10,
  userLevel: 'beginners',
  onboardingDone: false
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...DEFAULT_PROFILE, ...profile }));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetProfile() {
  try {
    const current = loadProfile();
    localStorage.setItem(
      PROFILE_KEY,
      JSON.stringify({ ...current, onboardingDone: false })
    );
  } catch {
    // Ignore storage errors
  }
}
