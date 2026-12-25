import './styles/main.css';
import { renderBottomNav } from './components/BottomNav.js';
import { renderHomePage } from './pages/HomePage.js';
import { renderTensesPage } from './pages/TensesPage.js';
import { renderExercisesPage } from './pages/ExercisesPage.js';
import { renderProgressPage } from './pages/ProgressPage.js';
import { renderOnboardingPage } from './pages/OnboardingPage.js';
import { loadProfile, resetProfile } from './utils/storage.js';

const appRoot = document.getElementById('app');
let activeTab = 'home';
let pendingEntrance = false;

function renderApp() {
  appRoot.innerHTML = '';
  const profile = loadProfile();

  if (!profile.onboardingDone) {
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero: false } }));
    const main = document.createElement('main');
    main.className = 'app-main app-main--fullscreen';
    main.appendChild(
      renderOnboardingPage((animateEntrance = false) => {
        activeTab = 'home';
        pendingEntrance = Boolean(animateEntrance);
        renderApp();
      })
    );
    appRoot.appendChild(main);
    return;
  }

  const animateNow = pendingEntrance;
  pendingEntrance = false;

  const main = document.createElement('main');
  main.className = 'app-main';

  if (activeTab === 'home') {
    main.appendChild(
      renderHomePage(
        navigateTo,
        profile,
        () => {
          resetProfile();
          renderApp();
        },
        animateNow
      )
    );
  } else if (activeTab === 'tenses') {
    main.appendChild(renderTensesPage());
  } else if (activeTab === 'exercises') {
    main.appendChild(renderExercisesPage());
  } else if (activeTab === 'progress') {
    main.appendChild(
      renderProgressPage(() => {
        resetProfile();
        renderApp();
      })
    );
  }

  appRoot.appendChild(main);
  appRoot.appendChild(renderBottomNav(activeTab, navigateTo, animateNow));
}

function navigateTo(tabId) {
  if (tabId === activeTab) return;
  activeTab = tabId;
  if (tabId !== 'home') {
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero: false } }));
  }
  renderApp();
  const mainEl = appRoot.querySelector('.app-main');
  if (mainEl) mainEl.scrollTop = 0;
}

renderApp();

if (import.meta.env.DEV) {
  import('./utils/reviewOverlay.js').then(({ initReviewOverlay }) => {
    initReviewOverlay(() => activeTab);
  });
}
