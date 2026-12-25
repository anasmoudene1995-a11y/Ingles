import {
  Mic,
  BookOpen,
  PenLine,
  ChevronRight,
  ArrowLeft,
  Layers,
  Plane,
  Sparkles,
  Music,
  LogOut
} from 'lucide';
import catalog from '../data/catalog.json';
import { coursesContent, getModuleContent, getExtraContent, getFallbackContent } from '../data/coursesContent.js';
import { createIcon } from '../utils/icons.js';

const ICON_MAP = {
  mic: Mic,
  book: BookOpen,
  pen: PenLine,
  plane: Plane,
  sparkles: Sparkles,
  music: Music
};

const EXTRAS_TONES = ['coral', 'amber', 'emerald', 'blue', 'violet'];

const CATEGORY_THEMES = {
  speaking: 'blue',
  reading: 'emerald',
  grammar: 'violet'
};

/**
 * Détermine la destination de navigation pour un module cliqué.
 * Gère les cas spéciaux : grammaire → 12 Temps / Exercices, scrambled → Exercices, dictation → Exercices.
 */
function resolveModuleDestination(item, activeLevel, activeCategory, activeView) {
  // Grammaire facile (beginners) → ouvre la vue des 12 Temps
  if (item.id === 'easy-grammar-exercises') {
    return { type: 'tense', tenseId: 'present-simple', groupId: 'present' };
  }

  // Grammaire avancée (intermediate) → ouvre la vue des 12 Temps
  if (item.id === 'advanced-grammar') {
    return { type: 'tense', tenseId: 'present-simple', groupId: 'present' };
  }

  // Scrambled sentences → ouvre Exercices avec mode "Phrases mélangées"
  if (item.id === 'scrambled-sentences') {
    return { type: 'exercise', exerciseMode: 'scramble' };
  }

  // Dictation (débutant ou intermédiaire) → ouvre Exercices avec mode "Dictée audio"
  if (item.id === 'beginners-dictation' || item.id === 'online-dictation') {
    return { type: 'exercise', exerciseMode: 'dictation' };
  }

  // Cas général : module avec contenu dans coursesContent
  const isExtras = activeView === 'extras';
  const levelId = isExtras ? 'extras' : activeLevel;
  const categoryId = isExtras ? 'extras' : (activeCategory || 'extras');

  // Vérifier si le contenu existe dans coursesContent
  let content = null;
  if (isExtras) {
    content = getExtraContent(item.id);
  } else {
    content = getModuleContent(levelId, categoryId, item.id);
  }

  // Fallback intelligent : si le contenu exact manque, générer un contenu par défaut
  if (!content) {
    const fallback = getFallbackContent(item.id, levelId, categoryId);
    return { type: 'module', moduleId: item.id, levelId, categoryId, fallback: true, fallbackContent: fallback };
  }

  return { type: 'module', moduleId: item.id, levelId, categoryId };
}

export function renderHomePage(onNavigate, profile = {}, onLogout = null, animateEntrance = false) {
  const section = document.createElement('section');
  section.className = 'page page--home';

  let activeLevel = profile.userLevel === 'intermediate' ? 'intermediate' : 'beginners';
  let activeView = 'courses'; // 'courses' | 'extras'
  let activeCategory = null;

  function syncStatusBar(isHero) {
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero } }));
  }

  function handleModuleClick(item, categoryTitle) {
    // Toujours déléguer à onNavigate (géré par main.js avec detailState)
    const destination = resolveModuleDestination(item, activeLevel, activeCategory, activeView);
    onNavigate(destination);
  }

  function renderCategoryView() {
    syncStatusBar(false);
    section.innerHTML = '';
    const levelData = catalog[activeLevel];
    const currentCard = levelData.cards.find((c) => c.id === activeCategory);
    const items = levelData.categories[activeCategory] || [];
    const theme = CATEGORY_THEMES[activeCategory] || 'blue';

    const wrapper = document.createElement('div');
    wrapper.className = `category-subpage category-theme--${theme}`;

    const topBanner = document.createElement('div');
    topBanner.className = 'subpage-banner';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.appendChild(createIcon(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode('Retour'));
    backBtn.addEventListener('click', () => {
      activeCategory = null;
      render();
    });

    const titleWrap = document.createElement('div');
    titleWrap.className = 'subpage-header';
    titleWrap.innerHTML = `
      <span class="subpage-header__level">${levelData.label}</span>
      <h1 class="subpage-header__title">${currentCard.title}</h1>
    `;

    topBanner.appendChild(backBtn);
    topBanner.appendChild(titleWrap);
    wrapper.appendChild(topBanner);

    const listSurface = document.createElement('div');
    listSurface.className = 'course-list-surface';

    items.forEach((item) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'course-row';

      const badge = document.createElement('span');
      badge.className = `row-badge${item.isNew ? ' row-badge--new' : ' row-badge--themed'}`;
      badge.textContent = item.badge;

      const textWrap = document.createElement('div');
      textWrap.className = 'course-row__text';
      textWrap.innerHTML = `
        <span class="course-row__title">${item.title}</span>
        <span class="course-row__desc">${item.desc}</span>
      `;

      row.appendChild(badge);
      row.appendChild(textWrap);
      row.appendChild(createIcon(ChevronRight, { size: 18, className: 'row-chevron' }));
      row.addEventListener('click', () => handleModuleClick(item, currentCard.title));
      listSurface.appendChild(row);
    });

    wrapper.appendChild(listSurface);
    section.appendChild(wrapper);
  }

  function renderHomeRootView() {
    syncStatusBar(true);
    section.innerHTML = '';

    // 1. Compact Indigo-Blue Header with Greeting (left) & Level Badge (right)
    const heroBanner = document.createElement('header');
    heroBanner.className = 'home-hero-banner home-hero-banner--compact';

    const leftGroup = document.createElement('div');
    leftGroup.className = 'home-hero-banner__left';

    const avatar = document.createElement('span');
    avatar.className = 'home-hero-avatar';
    const avatarBg = profile.userAvatarColor || '#0487D2';
    avatar.style.backgroundColor = avatarBg;
    avatar.style.color = avatarBg.toUpperCase() === '#FFDF37' ? '#1E293B' : '#FFFFFF';
    avatar.textContent = profile.userName ? profile.userName[0].toUpperCase() : 'I';

    const brand = document.createElement('div');
    brand.className = 'home-hero-banner__brand';
    const greetingTitle = profile.userName ? `Bonjour, ${profile.userName}` : 'Ingés';
    brand.innerHTML = `
      <h1 class="home-hero-banner__title"></h1>
      <p class="home-hero-banner__sub"><span class="home-hero-sub__dot" aria-hidden="true"></span>${catalog[activeLevel].label}</p>
    `;
    brand.querySelector('.home-hero-banner__title').textContent = greetingTitle;

    leftGroup.appendChild(avatar);
    leftGroup.appendChild(brand);

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'hero-logout-btn';
    logoutBtn.setAttribute('aria-label', 'Déconnecter le profil');
    logoutBtn.title = 'Déconnecter le profil';
    logoutBtn.appendChild(createIcon(LogOut, { size: 18 }));
    logoutBtn.addEventListener('click', () => {
      if (onLogout) onLogout();
    });

    heroBanner.appendChild(leftGroup);
    heroBanner.appendChild(logoutBtn);
    section.appendChild(heroBanner);

    // 2. Mini-Toggle ("Mes cours" | "Extras") — Intermediate only
    if (activeLevel === 'intermediate') {
      const miniToggle = document.createElement('div');
      miniToggle.className = 'mini-toggle';
      miniToggle.setAttribute('role', 'tablist');

      [
        { id: 'courses', label: 'Mes cours' },
        { id: 'extras', label: 'Extras' }
      ].forEach((tab) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.className = `mini-toggle__btn${activeView === tab.id ? ' is-active' : ''}`;
        btn.setAttribute('aria-selected', activeView === tab.id ? 'true' : 'false');
        btn.textContent = tab.label;
        btn.addEventListener('click', () => {
          if (activeView === tab.id) return;
          activeView = tab.id;
          render();
        });
        miniToggle.appendChild(btn);
      });
      section.appendChild(miniToggle);
    } else {
      activeView = 'courses';
    }

    // 3. Content: 5 Extras cards (Intermediate only) OR 3 Category cards of activeLevel
    if (activeLevel === 'intermediate' && activeView === 'extras') {
      const extrasStack = document.createElement('div');
      extrasStack.className = 'extras-stack';

      catalog.extras.items.forEach((item, idx) => {
        const tone = EXTRAS_TONES[idx % EXTRAS_TONES.length];
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'extra-card';

        const iconWrap = document.createElement('span');
        iconWrap.className = `extra-card__icon extra-card__icon--${tone}`;
        iconWrap.appendChild(createIcon(ICON_MAP[item.icon] || Sparkles, { size: 19 }));

        const textWrap = document.createElement('div');
        textWrap.className = 'extra-card__text';
        textWrap.innerHTML = `
          <span class="extra-card__title">${item.title}</span>
          <span class="extra-card__desc">${item.desc}</span>
        `;

        card.appendChild(iconWrap);
        card.appendChild(textWrap);
        card.appendChild(createIcon(ChevronRight, { size: 18, className: 'row-chevron' }));
        card.addEventListener('click', () => handleModuleClick(item, 'Extras'));
        extrasStack.appendChild(card);
      });

      section.appendChild(extrasStack);
      return;
    }

    const stack = document.createElement('div');
    stack.className = `category-cards-stack${animateEntrance ? ' home-stagger' : ''}`;
    animateEntrance = false;

    catalog[activeLevel].cards.forEach((cat) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `category-hero-card category-hero-card--${cat.tone}`;

      const iconWrap = document.createElement('span');
      iconWrap.className = 'category-hero-card__icon';
      iconWrap.appendChild(createIcon(ICON_MAP[cat.icon] || BookOpen, { size: 22 }));

      const textWrap = document.createElement('div');
      textWrap.className = 'category-hero-card__text';
      textWrap.innerHTML = `
        <span class="category-hero-card__title">${cat.title}</span>
        <span class="category-hero-card__sub">${cat.subtitle}</span>
      `;

      card.appendChild(iconWrap);
      card.appendChild(textWrap);
      card.appendChild(createIcon(ChevronRight, { size: 20, className: 'category-hero-card__chevron' }));
      card.addEventListener('click', () => {
        activeCategory = cat.id;
        render();
      });

      stack.appendChild(card);
    });

    section.appendChild(stack);
  }

  function render() {
    if (activeCategory) {
      renderCategoryView();
    } else {
      renderHomeRootView();
    }
    const mainEl = section.closest('.app-main');
    if (mainEl) mainEl.scrollTop = 0;
  }

  render();
  return section;
}
