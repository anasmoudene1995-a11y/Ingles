import tensesData from '../data/tenses/tenses.json';
import { createLessonCard } from '../components/LessonCard.js';

export function renderTensesPage(onNavigate) {
  const section = document.createElement('section');
  section.className = 'page page--tenses';

  const header = document.createElement('header');
  header.className = 'page-header';
  header.innerHTML = `
    <h1>Les 12 Temps Anglais</h1>
    <p>Vue d'ensemble : Temps (Présent, Passé, Futur) × Aspects (Simple, Continuous, Perfect, Perfect Continuous).</p>
  `;
  section.appendChild(header);

  tensesData.groups.forEach((group) => {
    const groupWrapper = document.createElement('div');
    groupWrapper.className = 'tense-group';

    const groupTitle = document.createElement('h2');
    groupTitle.className = 'tense-group__title';
    groupTitle.style.borderLeftColor = group.color;
    groupTitle.innerHTML = `${group.label} <span class="tense-group__en">${group.englishLabel}</span>`;
    groupWrapper.appendChild(groupTitle);

    const grid = document.createElement('div');
    grid.className = 'tenses-grid';

    const items = tensesData.tenses.filter((t) => t.group === group.id);
    items.forEach((tense) => {
      const card = createLessonCard(tense, group.color);
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        onNavigate({ type: 'tense', tenseId: tense.id, groupId: group.id });
      });
      grid.appendChild(card);
    });

    groupWrapper.appendChild(grid);
    section.appendChild(groupWrapper);
  });

  return section;
}
