import { Wrench } from 'lucide';
import exercisesData from '../data/exercises/exercises.json';
import { createIcon } from '../utils/icons.js';

export function renderExercisesPage(onNavigate, profile) {
  const section = document.createElement('section');
  section.className = 'page page--exercises';

  const categoriesHtml = exercisesData.categories
    .map(
      (cat) => `
      <div class="category-chip" id="chip-${cat.id}">
        <span>${cat.label}</span>
        <small>Bientôt disponible</small>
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
      <h2>Banque d'exercices en préparation</h2>
      <p>Les modules suivants seront activés dans les prochaines étapes :</p>
      <div class="category-list">${categoriesHtml}</div>
    </div>
  `;

  section.querySelector('#ex-icon-slot').appendChild(createIcon(Wrench, { size: 28 }));

  // Activer le premier chip comme exercice disponible
  const firstChipId = exercisesData.categories[0]?.id;
  if (firstChipId) {
    const firstChip = section.querySelector(`#chip-${firstChipId}`);
    if (firstChip) {
      firstChip.style.background = 'rgba(4, 135, 210, 0.05)';
      firstChip.style.borderColor = 'rgba(4, 135, 210, 0.3)';
      firstChip.querySelector('small').textContent = 'Disponible';
      firstChip.querySelector('small').style.color = '#0487D2';
      firstChip.addEventListener('click', () => {
        onNavigate({ type: 'exercise' });
      });
    }
  }

  return section;
}
