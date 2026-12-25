import { ArrowLeft } from 'lucide';
import { createIcon } from '../utils/icons.js';
import content from '../data/content.json';

export function renderTenseDetailPage(tenseId, groupId, onNavigate) {
  const section = document.createElement('section');
  section.className = 'page page--tense-detail';

  const groupData = content.tenses.groups.find((g) => g.id === groupId);
  const tense = groupData.tenses.find((t) => t.id === tenseId);

  if (!tense) {
    section.innerHTML = `
      <div class="tense-detail">
        <button class="back-btn back-btn--glass" id="btn-back">
          ${createIcon(ArrowLeft, { size: 17 }).outerHTML} Retour
        </button>
        <div class="tense-header">
          <h1 class="tense-main-title">Temps introuvable</h1>
          <p class="tense-subtitle">Ce temps n'est pas disponible.</p>
        </div>
      </div>
    `;
    section.querySelector('#btn-back').addEventListener('click', () => {
      onNavigate('tenses');
    });
    return section;
  }

  const toneColor = groupData.color;

  section.innerHTML = `
    <div class="tense-detail">
      <button class="back-btn back-btn--glass" id="btn-back">
        ${createIcon(ArrowLeft, { size: 17 }).outerHTML} Retour
      </button>

      <div class="tense-header">
        <span class="tense-group-badge" style="background: rgba(${hexToRgb(toneColor)}, 0.1); color: ${toneColor}; border: 1px solid rgba(${hexToRgb(toneColor)}, 0.2);">
          ${groupData.label} · ${groupData.englishLabel}
        </span>
        <h1 class="tense-main-title">${tense.name}</h1>
        <p class="tense-subtitle">${tense.frName}</p>
        <div class="tense-meta-grid">
          <div class="tense-meta-card">
            <span class="tense-meta-card__label">Formule</span>
            <span class="tense-meta-card__value" style="font-family: ui-monospace, Consolas, monospace; font-size: 14px;">${tense.formula}</span>
          </div>
          <div class="tense-meta-card">
            <span class="tense-meta-card__label">Usage</span>
            <span class="tense-meta-card__value">${tense.group.charAt(0).toUpperCase() + tense.group.slice(1)}</span>
          </div>
        </div>
      </div>

      <div class="tense-content-card">
        <h3>📋 Règle</h3>
        <p>${tense.summary}</p>
      </div>

      <div class="tense-content-card">
        <h3>💬 Exemple</h3>
        <p style="font-size: 17px; font-style: italic; color: #0487D2;">« ${tense.example} »</p>
      </div>

      <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #E2E8F0; text-align: center;">
        <p style="font-size: 12px; color: #94A3B8; margin: 0;">
          Source : <a href="https://www.rong-chang.com/" target="_blank" rel="noopener" style="color: #0487D2; text-decoration: underline;">rong-chang.com</a>
        </p>
      </div>
    </div>
  `;

  section.querySelector('#btn-back').addEventListener('click', () => {
    onNavigate('tenses');
  });

  return section;
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}
