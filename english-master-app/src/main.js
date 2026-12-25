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
import { initDB, loadUserProfile, saveUserProfile } from './data/db.js';

const appRoot = document.getElementById('app');
let activeTab = 'home';
let pendingEntrance = false;
let detailState = null; // { type: 'module' | 'tense' | 'exercise', ...params }
let dbReady = false;

/**
 * Initialise la base de données locale et charge le profil utilisateur.
 */
async function initApp() {
  try {
    await initDB();
    dbReady = true;
    console.log('Base de données locale initialisée');
  } catch (err) {
    console.error('Erreur initialisation DB:', err);
    dbReady = false;
  }
}

initApp();

function safeRender(fn) {
  try {
    return fn();
  } catch (err) {
    console.error('Erreur de rendu:', err);
    const section = document.createElement('section');
    section.className = 'page page--error';
    section.innerHTML = `
      <div style="padding: 40px 20px; text-align: center; max-width: 600px; margin: 0 auto;">
        <h1 style="font-size: 24px; color: #0487D2; margin-bottom: 12px;">Erreur de chargement</h1>
        <p style="color: #64748B; line-height: 160%;">${err.message}</p>
        <button onclick="window.goBack()" style="background: #0487D2; color: white; border: none; padding: 12px 24px; border-radius: 10px; cursor: pointer; margin-top: 20px;">
          Retour à l'accueil
        </button>
      </div>
    `;
    return section;
  }
}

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

  // Routes de détail (prioritaires)
  if (detailState) {
    try {
      if (detailState.type === 'module') {
        main.appendChild(
          renderModuleDetailPage(
            detailState.moduleId,
            detailState.levelId,
            detailState.categoryId,
            navigateTo,
            profile,
            detailState.fallbackContent || null
          )
        );
      } else if (detailState.type === 'tense') {
        main.appendChild(
          renderTenseDetailPage(detailState.tenseId, detailState.groupId, navigateTo)
        );
      } else if (detailState.type === 'exercise') {
        main.appendChild(renderExercisePage(navigateTo, profile, detailState.exerciseMode || null));
      }
    } catch (err) {
      console.error('Erreur route détail:', err);
      main.appendChild(safeRender(() => {
        const section = document.createElement('section');
        section.className = 'page page--error';
        section.innerHTML = `
          <div style="padding: 40px 20px; text-align: center; max-width: 600px; margin: 0 auto;">
            <h1 style="font-size: 24px; color: #0487D2; margin-bottom: 12px;">Erreur de chargement</h1>
            <p style="color: #64748B;">${err.message}</p>
            <button onclick="window.goBack()" style="background: #0487D2; color: white; border: none; padding: 12px 24px; border-radius: 10px; cursor: pointer; margin-top: 20px;">
              Retour
            </button>
          </div>
        `;
        return section;
      }));
    }
    appRoot.appendChild(main);
    appRoot.appendChild(renderBottomNav(activeTab, navigateTo, animateNow));
    return;
  }

  // Routes principales
  try {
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
  } catch (err) {
    console.error('Erreur route principale:', err);
    main.appendChild(safeRender(() => {
      const section = document.createElement('section');
      section.className = 'page page--error';
      section.innerHTML = `
        <div style="padding: 40px 20px; text-align: center; max-width: 600px; margin: 0 auto;">
          <h1 style="font-size: 24px; color: #0487D2; margin-bottom: 12px;">Erreur de chargement</h1>
          <p style="color: #64748B;">${err.message}</p>
          <button onclick="window.goBack()" style="background: #0487D2; color: white; border: none; padding: 12px 24px; border-radius: 10px; cursor: pointer; margin-top: 20px;">
            Retour à l'accueil
          </button>
        </div>
      `;
      return section;
    }));
  }

  appRoot.appendChild(main);
  appRoot.appendChild(renderBottomNav(activeTab, navigateTo, animateNow));
}

function navigateTo(target) {
  if (target && typeof target === 'object') {
    detailState = target;
    activeTab = 'home';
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

// Gestionnaire d'erreurs global pour éviter la page blanche
window.addEventListener('error', (e) => {
  console.error('Erreur JS globale:', e.error || e.message);
  if (appRoot && !appRoot.querySelector('.page--error')) {
    appRoot.innerHTML = '';
    const main = document.createElement('main');
    main.className = 'app-main';
    main.innerHTML = `
      <div style="padding: 40px 20px; text-align: center; max-width: 600px; margin: 0 auto;">
        <h1 style="font-size: 24px; color: #0487D2; margin-bottom: 12px;">Erreur inattendue</h1>
        <p style="color: #64748B; line-height: 160%;">${e.error ? e.error.message : e.message}</p>
        <button onclick="window.location.reload()" style="background: #0487D2; color: white; border: none; padding: 12px 24px; border-radius: 10px; cursor: pointer; margin-top: 20px;">
          Recharger l'application
        </button>
      </div>
    `;
    appRoot.appendChild(main);
    appRoot.appendChild(renderBottomNav('home', navigateTo, false));
  }
});

renderApp();

if (import.meta.env.DEV) {
  import('./utils/reviewOverlay.js').then(({ initReviewOverlay }) => {
    initReviewOverlay(() => activeTab);
  }).catch((err) => {
    console.warn('reviewOverlay non chargé:', err);
  });
}
