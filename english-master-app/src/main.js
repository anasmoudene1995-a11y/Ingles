import './styles/main.css';
import { renderBottomNav } from './components/BottomNav.js';
import { renderHomePage } from './pages/HomePage.js';
import { renderTensesPage } from './pages/TensesPage.js';
import { renderTenseDetailPage } from './pages/TenseDetailPage.js';
import { renderExercisesPage } from './pages/ExercisesPage.js';
import { renderExercisePage } from './pages/ExercisePage.js';
import { renderProgressPage } from './pages/ProgressPage.js';
import { renderModuleDetailPage } from './pages/ModuleDetailPage.js';
import { renderOnboardingPage } from './pages/OnboardingPage.js';
import { loadProfile, resetProfile } from './utils/storage.js';

const appRoot = document.getElementById('app');
let activeTab = 'home';
let pendingEntrance = false;
// État pour les pages de détail
let detailState = null; // { type: 'module' | 'tense' | 'exercise', ...params }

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
        detailState = null;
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

  // Routes de détail
  if (detailState) {
    if (detailState.type === 'module') {
      main.appendChild(
        renderModuleDetailPage(
          detailState.moduleId,
          detailState.levelId,
          detailState.categoryId,
          navigateTo,
          profile
        )
      );
    } else if (detailState.type === 'tense') {
      main.appendChild(
        renderTenseDetailPage(detailState.tenseId, detailState.groupId, navigateTo)
      );
    } else if (detailState.type === 'exercise') {
      main.appendChild(
        renderExercisePage(navigateTo, profile)
      );
    }
    appRoot.appendChild(main);
    appRoot.appendChild(renderBottomNav(activeTab, navigateTo, animateNow));
    return;
  }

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
    main.appendChild(renderTensesPage(navigateTo));
  } else if (activeTab === 'exercises') {
    main.appendChild(renderExercisesPage(navigateTo, profile));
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

function navigateTo(target) {
  // Si c'est un objet de navigation détaillée
  if (target && typeof target === 'object') {
    detailState = target;
    activeTab = 'home'; // garder l'onglet home actif visuellement
    renderApp();
    const mainEl = appRoot.querySelector('.app-main');
    if (mainEl) mainEl.scrollTop = 0;
    return;
  }

  const tabId = target;
  if (tabId === activeTab && !detailState) return;
  activeTab = tabId;
  detailState = null;
  if (tabId !== 'home') {
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero: false } }));
  }
  renderApp();
  const mainEl = appRoot.querySelector('.app-main');
  if (mainEl) mainEl.scrollTop = 0;
}

function goBack() {
  detailState = null;
  renderApp();
  const mainEl = appRoot.querySelector('.app-main');
  if (mainEl) mainEl.scrollTop = 0;
}

window.goBack = goBack;

renderApp();

if (import.meta.env.DEV) {
  import('./utils/reviewOverlay.js').then(({ initReviewOverlay }) => {
    initReviewOverlay(() => activeTab);
  });
}
