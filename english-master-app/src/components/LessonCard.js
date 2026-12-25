export function createLessonCard(tense, groupColor) {
  const card = document.createElement('article');
  card.className = 'lesson-card';
  card.style.setProperty('--accent', groupColor);

  card.innerHTML = `
    <div class="lesson-card__top">
      <h3 class="lesson-card__title">${tense.name}</h3>
      <span class="lesson-card__formula">${tense.formula}</span>
    </div>
    <p class="lesson-card__subtitle">${tense.frName}</p>
    <p class="lesson-card__summary">${tense.summary}</p>
    <p class="lesson-card__example">« ${tense.example} »</p>
  `;

  return card;
}
