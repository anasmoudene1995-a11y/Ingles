import { ArrowLeft } from 'lucide';
import { createIconEl } from '../utils/icons.js';
import { tensesData } from '../data/tensesData.js';

export function renderTenseDetailPage(tenseId, groupId, onNavigate) {
  const section = document.createElement('section');
  section.className = 'page page--tense-detail';

  try {
    const groupData = tensesData.groups.find((g) => g.id === groupId);
    if (!groupData) throw new Error('Groupe de temps non trouvé: ' + groupId);
    const tense = tensesData.tenses.find((t) => t.id === tenseId && t.group === groupId);
    if (!tense) throw new Error('Temps non trouvé: ' + tenseId);

    const toneColor = groupData.color;

    // Bouton retour
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.appendChild(createIconEl(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode(' Retour'));
    backBtn.addEventListener('click', () => {
      onNavigate('tenses');
    });
    section.appendChild(backBtn);

    // En-tête
    const header = document.createElement('div');
    header.className = 'tense-header';
    section.appendChild(header);

    const badge = document.createElement('span');
    badge.className = 'tense-group-badge';
    badge.style.background = 'rgba(4, 135, 210, 0.1)';
    badge.style.color = toneColor;
    badge.style.border = '1px solid rgba(4, 135, 210, 0.2)';
    badge.textContent = groupData.label + ' · ' + groupData.englishLabel;
    header.appendChild(badge);

    const h1 = document.createElement('h1');
    h1.className = 'tense-main-title';
    h1.textContent = tense.name;
    header.appendChild(h1);

    const sub = document.createElement('p');
    sub.className = 'tense-subtitle';
    sub.textContent = tense.frName;
    header.appendChild(sub);

    const metaGrid = document.createElement('div');
    metaGrid.className = 'tense-meta-grid';

    const metaFormula = document.createElement('div');
    metaFormula.className = 'tense-meta-card';
    const metaFormulaLabel = document.createElement('span');
    metaFormulaLabel.className = 'tense-meta-card__label';
    metaFormulaLabel.textContent = 'Formule';
    const metaFormulaValue = document.createElement('span');
    metaFormulaValue.className = 'tense-meta-card__value';
    metaFormulaValue.style.fontFamily = 'ui-monospace, Consolas, monospace';
    metaFormulaValue.style.fontSize = '14px';
    metaFormulaValue.textContent = tense.formula;
    metaFormula.appendChild(metaFormulaLabel);
    metaFormula.appendChild(metaFormulaValue);
    metaGrid.appendChild(metaFormula);

    const metaUsage = document.createElement('div');
    metaUsage.className = 'tense-meta-card';
    const metaUsageLabel = document.createElement('span');
    metaUsageLabel.className = 'tense-meta-card__label';
    metaUsageLabel.textContent = 'Temps';
    const metaUsageValue = document.createElement('span');
    metaUsageValue.className = 'tense-meta-card__value';
    metaUsageValue.textContent = tense.group.charAt(0).toUpperCase() + tense.group.slice(1);
    metaUsage.appendChild(metaUsageLabel);
    metaUsage.appendChild(metaUsageValue);
    metaGrid.appendChild(metaUsage);
    header.appendChild(metaGrid);

    // Règle
    const ruleCard = document.createElement('div');
    ruleCard.className = 'tense-content-card';
    const ruleTitle = document.createElement('h3');
    ruleTitle.textContent = '📋 Règle';
    const ruleText = document.createElement('p');
    ruleText.textContent = tense.summary;
    ruleCard.appendChild(ruleTitle);
    ruleCard.appendChild(ruleText);
    section.appendChild(ruleCard);

    // Exemple
    const exampleCard = document.createElement('div');
    exampleCard.className = 'tense-content-card';
    const exampleTitle = document.createElement('h3');
    exampleTitle.textContent = '💬 Exemple';
    const exampleText = document.createElement('p');
    exampleText.style.fontSize = '17px';
    exampleText.style.fontStyle = 'italic';
    exampleText.style.color = '#0487D2';
    exampleText.textContent = '« ' + tense.example + ' »';
    exampleCard.appendChild(exampleTitle);
    exampleCard.appendChild(exampleText);
    section.appendChild(exampleCard);

    // Source
    const sourceDiv = document.createElement('div');
    sourceDiv.style.marginTop = '20px';
    sourceDiv.style.paddingTop = '20px';
    sourceDiv.style.borderTop = '1px solid #E2E8F0';
    sourceDiv.style.textAlign = 'center';
    const sourceP = document.createElement('p');
    sourceP.style.fontSize = '12px';
    sourceP.style.color = '#94A3B8';
    sourceP.style.margin = '0';
    sourceP.innerHTML = 'Source : <a href="https://www.rong-chang.com/" target="_blank" rel="noopener" style="color: #0487D2; text-decoration: underline;">rong-chang.com</a>';
    sourceDiv.appendChild(sourceP);
    section.appendChild(sourceDiv);

  } catch (err) {
    console.error('Erreur TenseDetailPage:', err);
    section.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'detail-card';
    card.style.padding = '40px 20px';
    card.style.textAlign = 'center';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.style.marginBottom = '20px';
    backBtn.appendChild(createIconEl(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode(' Retour'));
    backBtn.addEventListener('click', () => {
      onNavigate('tenses');
    });

    const h1 = document.createElement('h1');
    h1.className = 'detail-card__title';
    h1.textContent = 'Temps non disponible';
    h1.style.color = '#0487D2';

    const p = document.createElement('p');
    p.className = 'detail-card__desc';
    p.textContent = 'Une erreur est survenue lors du chargement de ce temps.';
    p.style.color = '#64748B';
    p.style.marginTop = '12px';

    card.appendChild(backBtn);
    card.appendChild(h1);
    card.appendChild(p);
    section.appendChild(card);
  }

  return section;
}
