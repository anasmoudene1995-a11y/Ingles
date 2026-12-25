import { ArrowLeft, Calendar, Check, Rocket, Sparkles, Sprout, User } from 'lucide';
import { createIcon } from '../utils/icons.js';
import { loadProfile, saveProfile } from '../utils/storage.js';

const AVATAR_COLORS = [
  { id: 'sky-deep', hex: '#0487D2', label: 'Bleu ciel profond' },
  { id: 'sky-light', hex: '#62B3E3', label: 'Bleu ciel doux' },
  { id: 'leaf-green', hex: '#6F8930', label: 'Vert feuille' },
  { id: 'marigold', hex: '#EB9008', label: 'Ambre chaud' },
  { id: 'sun-yellow', hex: '#FFDF37', label: 'Jaune tournesol' }
];

export function renderOnboardingPage(onComplete) {
  const section = document.createElement('section');
  section.className = 'page page--onboarding';

  const existing = loadProfile();
  let step = 1; // 1 | 2 | 3 (reveal)
  let userName = existing.userName || '';
  let userAge = existing.userAge ? String(existing.userAge) : '';
  let userAvatarColor = existing.userAvatarColor || '#0487D2';
  let userLevel = existing.userLevel || 'beginners';

  function isStep1Valid() {
    const ageNum = Number(userAge);
    return Boolean(userName.trim()) && Number.isFinite(ageNum) && ageNum >= 3 && ageNum <= 120;
  }

  function finishOnboarding() {
    saveProfile({
      userName: userName.trim(),
      userAge: String(Number(userAge)),
      userAvatarColor,
      userLevel,
      onboardingDone: true
    });
    step = 3;
    render();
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

    // 2 Inputs Row: Nom & Âge
    const fieldsGrid = document.createElement('div');
    fieldsGrid.className = 'ob-fields-row';

    // Name Field
    const nameGroup = document.createElement('div');
    nameGroup.className = 'ob-field ob-field--name';

    const nameLabel = document.createElement('label');
    nameLabel.className = 'ob-label';
    nameLabel.setAttribute('for', 'ob-name-input');
    nameLabel.textContent = 'Nom';

    const nameWrap = document.createElement('div');
    nameWrap.className = 'ob-input-wrap';

    const nameIcon = document.createElement('span');
    nameIcon.className = 'ob-input-icon';
    nameIcon.appendChild(createIcon(User, { size: 18 }));

    const nameInput = document.createElement('input');
    nameInput.id = 'ob-name-input';
    nameInput.type = 'text';
    nameInput.className = 'ob-input ob-input--with-icon';
    nameInput.placeholder = 'Ton nom...';
    nameInput.value = userName;
    nameInput.maxLength = 32;
    nameInput.autocomplete = 'given-name';

    nameWrap.appendChild(nameIcon);
    nameWrap.appendChild(nameInput);
    nameGroup.appendChild(nameLabel);
    nameGroup.appendChild(nameWrap);

    // Age Field
    const ageGroup = document.createElement('div');
    ageGroup.className = 'ob-field ob-field--age';

    const ageLabel = document.createElement('label');
    ageLabel.className = 'ob-label';
    ageLabel.setAttribute('for', 'ob-age-input');
    ageLabel.textContent = 'Âge';

    const ageWrap = document.createElement('div');
    ageWrap.className = 'ob-input-wrap';

    const ageIcon = document.createElement('span');
    ageIcon.className = 'ob-input-icon';
    ageIcon.appendChild(createIcon(Calendar, { size: 17 }));

    const ageInput = document.createElement('input');
    ageInput.id = 'ob-age-input';
    ageInput.type = 'number';
    ageInput.inputMode = 'numeric';
    ageInput.min = '3';
    ageInput.max = '120';
    ageInput.className = 'ob-input ob-input--with-icon';
    ageInput.placeholder = 'Âge';
    ageInput.value = userAge;

    ageWrap.appendChild(ageIcon);
    ageWrap.appendChild(ageInput);
    ageGroup.appendChild(ageLabel);
    ageGroup.appendChild(ageWrap);

    fieldsGrid.appendChild(nameGroup);
    fieldsGrid.appendChild(ageGroup);

    // Continue Button
    const continueBtn = document.createElement('button');
    continueBtn.type = 'button';
    continueBtn.className = 'ob-primary-btn';
    continueBtn.textContent = 'Continuer';
    continueBtn.disabled = !isStep1Valid();

    function goNext() {
      if (!isStep1Valid()) return;
      step = 2;
      render();
    }

    nameInput.addEventListener('input', (e) => {
      userName = e.target.value;
      updateAvatarPreview(avatarCircle);
      continueBtn.disabled = !isStep1Valid();
    });

    ageInput.addEventListener('input', (e) => {
      userAge = e.target.value;
      continueBtn.disabled = !isStep1Valid();
    });

    [nameInput, ageInput].forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && isStep1Valid()) {
          goNext();
        }
      });
    });

    continueBtn.addEventListener('click', goNext);

    body.appendChild(title);
    body.appendChild(sub);
    body.appendChild(avatarWrap);
    body.appendChild(fieldsGrid);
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

  function renderRevealStep() {
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero: true } }));
    section.innerHTML = '';

    const reveal = document.createElement('div');
    reveal.className = 'ob-reveal';
    reveal.setAttribute('role', 'status');
    reveal.setAttribute('aria-live', 'polite');

    const center = document.createElement('div');
    center.className = 'ob-reveal__center';

    const avatarStage = document.createElement('div');
    avatarStage.className = 'ob-reveal__stage';

    const halo = document.createElement('span');
    halo.className = 'ob-reveal__halo';
    halo.setAttribute('aria-hidden', 'true');
    avatarStage.appendChild(halo);

    const particleColors = ['#FFDF37', '#FFFFFF', '#EB9008', '#FFDF37', '#FFFFFF', '#EB9008'];
    particleColors.forEach((col, i) => {
      const p = document.createElement('span');
      p.className = `ob-reveal__particle ob-reveal__particle--${i + 1}`;
      p.style.backgroundColor = col;
      p.setAttribute('aria-hidden', 'true');
      avatarStage.appendChild(p);
    });

    const avatar = document.createElement('div');
    avatar.className = 'ob-reveal__avatar';
    const isLightBg = userAvatarColor.toUpperCase() === '#FFDF37';
    avatar.style.backgroundColor = userAvatarColor;
    avatar.style.color = isLightBg ? '#1E293B' : '#FFFFFF';
    avatar.textContent = userName.trim()[0].toUpperCase();
    avatarStage.appendChild(avatar);

    const textBlock = document.createElement('div');
    textBlock.className = 'ob-reveal__text';

    const welcome = document.createElement('h1');
    welcome.className = 'ob-reveal__title';
    welcome.textContent = `Bienvenue, ${userName.trim()} !`;

    const levelLabel = userLevel === 'intermediate' ? 'Intermediate' : 'Beginners';
    const badge = document.createElement('span');
    badge.className = 'ob-reveal__badge';
    badge.textContent = userAge ? `${levelLabel} · ${Number(userAge)} ans` : levelLabel;

    textBlock.appendChild(welcome);
    textBlock.appendChild(badge);

    center.appendChild(avatarStage);
    center.appendChild(textBlock);
    reveal.appendChild(center);
    section.appendChild(reveal);

    let done = false;
    let autoTimer = null;
    let exitTimer = null;

    function triggerExit() {
      if (done) return;
      done = true;
      clearTimeout(autoTimer);
      reveal.classList.add('is-exiting');
      exitTimer = setTimeout(() => {
        onComplete(true);
      }, 300);
    }

    reveal.addEventListener('click', triggerExit);
    autoTimer = setTimeout(triggerExit, 1500);

    // Cleanup safety if element is unmounted externally
    section.cleanupReveal = () => {
      clearTimeout(autoTimer);
      clearTimeout(exitTimer);
    };
  }

  function render() {
    if (step === 1) {
      renderStep1();
    } else if (step === 2) {
      renderStep2();
    } else {
      renderRevealStep();
    }
  }

  render();
  return section;
}
