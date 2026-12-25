import { ArrowLeft, Check, Rocket, Sparkles, Sprout, User } from 'lucide';
import { createIcon } from '../utils/icons.js';
import { loadProfile, saveProfile } from '../utils/storage.js';

const AVATAR_COLORS = [
  { id: 'sky-deep', hex: '#0487D2', label: 'Bleu ciel profond' },
  { id: 'sky-light', hex: '#62B3E3', label: 'Bleu ciel doux' },
  { id: 'leaf-green', hex: '#6F8930', label: 'Vert feuille' },
  { id: 'marigold', hex: '#EB9008', label: 'Ambre chaud' },
  { id: 'sun-yellow', hex: '#FFDF37', label: 'Jaune tournesol' }
];

const DAILY_GOALS = [5, 10, 15];

export function renderOnboardingPage(onComplete) {
  const section = document.createElement('section');
  section.className = 'page page--onboarding';

  const existing = loadProfile();
  let step = 1;
  let userName = existing.userName || '';
  let userAvatarColor = existing.userAvatarColor || '#0487D2';
  let dailyGoal = existing.dailyGoal || 10;
  let userLevel = existing.userLevel || 'beginners';

  function finishOnboarding() {
    saveProfile({
      userName: userName.trim(),
      userAvatarColor,
      dailyGoal,
      userLevel,
      onboardingDone: true
    });
    onComplete();
  }

  function updateAvatarPreview(avatarEl) {
    const trimmed = userName.trim();
    const isLightBg = userAvatarColor.toUpperCase() === '#FFDF37';
    avatarEl.style.background = userAvatarColor;
    avatarEl.style.color = isLightBg ? '#1E293B' : '#FFFFFF';
    avatarEl.style.boxShadow = `0 10px 24px ${userAvatarColor}44`;
    avatarEl.innerHTML = '';
    if (trimmed) {
      const initial = document.createElement('span');
      initial.className = 'ob-avatar__initial';
      initial.textContent = trimmed[0].toUpperCase();
      avatarEl.appendChild(initial);
    } else {
      avatarEl.appendChild(createIcon(User, { size: 32, strokeWidth: 2 }));
    }
  }

  function renderStep1() {
    section.innerHTML = '';

    const topRow = document.createElement('div');
    topRow.className = 'ob-top ob-top--compact';

    const brandPill = document.createElement('span');
    brandPill.className = 'ob-brand-pill';
    brandPill.appendChild(createIcon(Sparkles, { size: 15, className: 'ob-brand-pill__spark' }));
    brandPill.appendChild(document.createTextNode('Ingés'));

    const stepBadge = document.createElement('span');
    stepBadge.className = 'ob-step-indicator';
    stepBadge.textContent = '1 / 2';

    topRow.appendChild(brandPill);
    topRow.appendChild(stepBadge);
    section.appendChild(topRow);

    const body = document.createElement('div');
    body.className = 'ob-profile-body';

    const title = document.createElement('h1');
    title.className = 'ob-title';
    title.textContent = 'Créer mon profil';

    const sub = document.createElement('p');
    sub.className = 'ob-subtitle ob-subtitle--compact';
    sub.textContent = "Personnalise ton espace d'apprentissage";

    // Interactive Avatar + Color Swatches
    const avatarWrap = document.createElement('div');
    avatarWrap.className = 'ob-avatar-wrap';

    const avatarCircle = document.createElement('div');
    avatarCircle.className = 'ob-avatar';
    updateAvatarPreview(avatarCircle);

    const swatchesRow = document.createElement('div');
    swatchesRow.className = 'ob-swatches';

    function renderSwatches() {
      swatchesRow.innerHTML = '';
      AVATAR_COLORS.forEach((c) => {
        const swatch = document.createElement('button');
        swatch.type = 'button';
        swatch.className = `ob-swatch${userAvatarColor === c.hex ? ' is-selected' : ''}`;
        swatch.style.backgroundColor = c.hex;
        swatch.setAttribute('aria-label', c.label);
        swatch.addEventListener('click', () => {
          userAvatarColor = c.hex;
          updateAvatarPreview(avatarCircle);
          renderSwatches();
        });
        swatchesRow.appendChild(swatch);
      });
    }
    renderSwatches();

    avatarWrap.appendChild(avatarCircle);
    avatarWrap.appendChild(swatchesRow);

    // Name Field
    const fieldGroup = document.createElement('div');
    fieldGroup.className = 'ob-field';

    const fieldLabel = document.createElement('label');
    fieldLabel.className = 'ob-label';
    fieldLabel.setAttribute('for', 'ob-name-input');
    fieldLabel.textContent = 'Ton prénom';

    const inputWrap = document.createElement('div');
    inputWrap.className = 'ob-input-wrap';

    const inputIcon = document.createElement('span');
    inputIcon.className = 'ob-input-icon';
    inputIcon.appendChild(createIcon(User, { size: 18 }));

    const input = document.createElement('input');
    input.id = 'ob-name-input';
    input.type = 'text';
    input.className = 'ob-input ob-input--with-icon';
    input.placeholder = 'Ton prénom...';
    input.value = userName;
    input.maxLength = 32;
    input.autocomplete = 'given-name';

    inputWrap.appendChild(inputIcon);
    inputWrap.appendChild(input);
    fieldGroup.appendChild(fieldLabel);
    fieldGroup.appendChild(inputWrap);

    // Daily Goal Selector
    const goalGroup = document.createElement('div');
    goalGroup.className = 'ob-field';

    const goalLabel = document.createElement('span');
    goalLabel.className = 'ob-label';
    goalLabel.textContent = 'Objectif quotidien';

    const goalPills = document.createElement('div');
    goalPills.className = 'ob-goal-pills';

    function renderGoalPills() {
      goalPills.innerHTML = '';
      DAILY_GOALS.forEach((mins) => {
        const pill = document.createElement('button');
        pill.type = 'button';
        pill.className = `ob-goal-pill${dailyGoal === mins ? ' is-selected' : ''}`;
        pill.textContent = `${mins} min/j`;
        pill.addEventListener('click', () => {
          dailyGoal = mins;
          renderGoalPills();
        });
        goalPills.appendChild(pill);
      });
    }
    renderGoalPills();

    goalGroup.appendChild(goalLabel);
    goalGroup.appendChild(goalPills);

    // Continue Button
    const continueBtn = document.createElement('button');
    continueBtn.type = 'button';
    continueBtn.className = 'ob-primary-btn';
    continueBtn.textContent = 'Continuer';
    continueBtn.disabled = !userName.trim();

    function goNext() {
      if (!userName.trim()) return;
      step = 2;
      render();
    }

    input.addEventListener('input', (e) => {
      userName = e.target.value;
      updateAvatarPreview(avatarCircle);
      continueBtn.disabled = !userName.trim();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && userName.trim()) {
        goNext();
      }
    });

    continueBtn.addEventListener('click', goNext);

    body.appendChild(title);
    body.appendChild(sub);
    body.appendChild(avatarWrap);
    body.appendChild(fieldGroup);
    body.appendChild(goalGroup);
    body.appendChild(continueBtn);
    section.appendChild(body);
  }

  function renderStep2() {
    section.innerHTML = '';

    const topRow = document.createElement('div');
    topRow.className = 'ob-top';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'ob-back-btn';
    backBtn.appendChild(createIcon(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode('Retour'));
    backBtn.addEventListener('click', () => {
      step = 1;
      render();
    });

    const stepBadge = document.createElement('span');
    stepBadge.className = 'ob-step-indicator';
    stepBadge.textContent = '2 / 2';

    topRow.appendChild(backBtn);
    topRow.appendChild(stepBadge);
    section.appendChild(topRow);

    const body = document.createElement('div');
    body.className = 'ob-body';

    const title = document.createElement('h1');
    title.className = 'ob-title';
    title.textContent = `Enchanté, ${userName.trim()} !`;

    const sub = document.createElement('p');
    sub.className = 'ob-subtitle';
    sub.textContent = 'Choisis ton point de départ :';

    const grid = document.createElement('div');
    grid.className = 'ob-level-grid';

    const levels = [
      {
        id: 'beginners',
        title: 'Beginners',
        desc: 'Bases & premiers pas',
        icon: Sprout,
        tone: 'emerald'
      },
      {
        id: 'intermediate',
        title: 'Intermediate',
        desc: 'Perfectionnement & fluidité',
        icon: Rocket,
        tone: 'violet'
      }
    ];

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'ob-primary-btn';
    startBtn.textContent = 'Commencer';
    startBtn.addEventListener('click', finishOnboarding);

    function renderCards() {
      grid.innerHTML = '';
      levels.forEach((lvl) => {
        const isSelected = userLevel === lvl.id;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `ob-level-card ob-level-card--${lvl.tone}${isSelected ? ' is-selected' : ''}`;
        card.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

        const checkBadge = document.createElement('span');
        checkBadge.className = 'ob-level-card__check';
        checkBadge.appendChild(createIcon(Check, { size: 14, strokeWidth: 2.5 }));

        const iconCircle = document.createElement('span');
        iconCircle.className = `ob-level-card__circle ob-level-card__circle--${lvl.tone}`;
        iconCircle.appendChild(createIcon(lvl.icon, { size: 30 }));

        const cardTitle = document.createElement('span');
        cardTitle.className = 'ob-level-card__title';
        cardTitle.textContent = lvl.title;

        const cardDesc = document.createElement('span');
        cardDesc.className = 'ob-level-card__desc';
        cardDesc.textContent = lvl.desc;

        card.appendChild(checkBadge);
        card.appendChild(iconCircle);
        card.appendChild(cardTitle);
        card.appendChild(cardDesc);

        card.addEventListener('click', () => {
          userLevel = lvl.id;
          renderCards();
        });

        grid.appendChild(card);
      });
    }

    renderCards();
    body.appendChild(title);
    body.appendChild(sub);
    body.appendChild(grid);
    body.appendChild(startBtn);
    section.appendChild(body);
  }

  function render() {
    if (step === 1) {
      renderStep1();
    } else {
      renderStep2();
    }
  }

  render();
  return section;
}
