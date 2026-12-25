const STORAGE_KEY = 'english_master_progress_v1';
const PROFILE_KEY = 'inges_user_profile_v1';
const KINDERGARTEN_KEY = 'inges_kindergarten_done_v1';

const DEFAULT_PROGRESS = {
  completedTenses: [],
  completedLessons: 0,
  exercisesDone: 0,
  streakDays: 1,
  lastVisit: new Date().toISOString().slice(0, 10)
};

const DEFAULT_PROFILE = {
  userName: '',
  userAge: '',
  userAvatarColor: '#0487D2',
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

export function loadKindergartenDone() {
  try {
    const raw = localStorage.getItem(KINDERGARTEN_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function markKindergartenLessonDone(lessonId) {
  try {
    const done = loadKindergartenDone();
    if (!done.includes(lessonId)) {
      done.push(lessonId);
      localStorage.setItem(KINDERGARTEN_KEY, JSON.stringify(done));
      const progress = loadProgress();
      saveProgress({
        ...progress,
        completedLessons: (progress.completedLessons || 0) + 1
      });
    }
    return done;
  } catch {
    return [];
  }
}
