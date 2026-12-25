import { Wrench } from 'lucide';
import { exercisesData } from '../data/exercisesData.js';
import { createIcon } from '../utils/icons.js';

const MODE_LABELS = {
  fill_blank: 'Textes à trous',
  transform: 'Transformations',
  scramble: 'Phrases mélangées',
  error_hunt: 'Chasse à l\'erreur',
  dictation: 'Audio & Dictée'
};

export function renderExercisesPage(onNavigate, profile) {
  const section = document.createElement('section');
  section.className = 'page page--exercises';

  const categoriesHtml = exercisesData.categories
    .map(
      (cat) => `
      <div class="category-chip" id="chip-${cat.id}">
        <span>${cat.label}</span>
        <small>${cat.id === 'scramble' ? 'Disponible' : 'Bientôt disponible'}</small>
      </div>
    `
    )
    .join('');

  section.innerHTML = `
    <header class="page-header">
      <h1>Exercices</h1>
      <p>Entraînez-vous sur les 12 temps avec des activités interactives hors-ligne.</p>
    </header>
    <div class="empty-state">
      <div class="empty-state__icon" id="ex-icon-slot"></div>
      <h2>Banque d'exercices</h2>
      <p>Sélectionnez un type d'exercice pour commencer :</p>
      <div class="category-list">${categoriesHtml}</div>
    </div>
  `;

  section.querySelector('#ex-icon-slot').appendChild(createIcon(Wrench, { size: 28 }));

  // Activer tous les chips avec leur mode d'exercice
  exercisesData.categories.forEach((cat) => {
    const chip = section.querySelector(`#chip-${cat.id}`);
    if (chip) {
      const isAvailable = cat.id === 'scramble' || cat.id === 'dictation';
      chip.style.background = isAvailable ? 'rgba(4, 135, 210, 0.05)' : '#FBFCFE';
      chip.style.borderColor = isAvailable ? 'rgba(4, 135, 210, 0.3)' : 'var(--border)';
      chip.querySelector('small').textContent = isAvailable ? 'Disponible' : 'Bientôt disponible';
      chip.querySelector('small').style.color = isAvailable ? '#0487D2' : '#94A3B8';
      chip.style.cursor = isAvailable ? 'pointer' : 'default';
      chip.addEventListener('click', () => {
        if (isAvailable) {
          onNavigate({ type: 'exercise', exerciseMode: cat.id });
        }
      });
    }
  });

  return section;
}
