import { BookOpen, CheckCircle2, Flame, Pencil } from 'lucide';
import { loadProfile, loadProgress } from '../utils/storage.js';
import { createIcon } from '../utils/icons.js';

export function renderProgressPage(onResetProfile) {
  const progress = loadProgress();
  const profile = loadProfile();
  const section = document.createElement('section');
  section.className = 'page page--progress';

  const initial = profile.userName ? profile.userName[0].toUpperCase() : 'I';
  const levelLabel = profile.userLevel === 'intermediate' ? 'Intermediate' : 'Beginners';
  const ageSuffix = profile.userAge ? ` · ${profile.userAge} ans` : '';

  section.innerHTML = `
    <header class="page-header">
      <h1>Progrès</h1>
      <p>Suivi local de votre apprentissage (stocké hors-ligne sur l'appareil).</p>
    </header>

    <div class="profile-summary-card">
      <div class="profile-summary-card__left">
        <span class="profile-summary-avatar" id="prog-avatar"></span>
        <div class="profile-summary-info">
          <strong class="profile-summary-name" id="prog-name"></strong>
          <span class="profile-summary-meta">${levelLabel}${ageSuffix}</span>
        </div>
      </div>
      <button type="button" class="profile-edit-btn" id="btn-reset-profile">
        <span id="edit-icon-slot"></span>
        <span>Modifier</span>
      </button>
    </div>

    <div class="stats-grid">
      <div class="stat-card stat-card--indigo">
        <span class="stat-card__icon" id="stat-icon-tenses"></span>
        <span class="stat-card__value">${progress.completedTenses.length} / 12</span>
        <span class="stat-card__label">Temps maîtrisés</span>
      </div>
      <div class="stat-card stat-card--emerald">
        <span class="stat-card__icon" id="stat-icon-exercises"></span>
        <span class="stat-card__value">${progress.exercisesDone}</span>
        <span class="stat-card__label">Exercices réussis</span>
      </div>
      <div class="stat-card stat-card--coral">
        <span class="stat-card__icon" id="stat-icon-streak"></span>
        <span class="stat-card__value">${progress.streakDays} j</span>
        <span class="stat-card__label">Série actuelle</span>
      </div>
    </div>
  `;

  const avatarEl = section.querySelector('#prog-avatar');
  const avatarBg = profile.userAvatarColor || '#0487D2';
  avatarEl.style.backgroundColor = avatarBg;
  avatarEl.style.color = avatarBg.toUpperCase() === '#FFDF37' ? '#1E293B' : '#FFFFFF';
  avatarEl.textContent = initial;
  section.querySelector('#prog-name').textContent = profile.userName || 'Apprenant';

  section.querySelector('#edit-icon-slot').appendChild(createIcon(Pencil, { size: 14 }));
  section.querySelector('#stat-icon-tenses').appendChild(createIcon(BookOpen, { size: 20 }));
  section.querySelector('#stat-icon-exercises').appendChild(createIcon(CheckCircle2, { size: 20 }));
  section.querySelector('#stat-icon-streak').appendChild(createIcon(Flame, { size: 20 }));

  const resetBtn = section.querySelector('#btn-reset-profile');
  if (resetBtn && onResetProfile) {
    resetBtn.addEventListener('click', onResetProfile);
  }

  return section;
}
