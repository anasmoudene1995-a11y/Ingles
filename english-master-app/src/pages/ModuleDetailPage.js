import { ArrowLeft, Play, BookOpen, Mic, PenLine, Sparkles, Music, Plane, Volume2, VolumeX, CheckCircle2 } from 'lucide';
import { createIcon } from '../utils/icons.js';
import content from '../data/content.json';

const ICON_MAP = {
  mic: Mic,
  book: BookOpen,
  pen: PenLine,
  plane: Plane,
  sparkles: Sparkles,
  music: Music
};

export function renderModuleDetailPage(moduleId, levelId, categoryId, onNavigate, profile) {
  const section = document.createElement('section');
  section.className = 'page page--module-detail';

  // Récupérer les données du module
  let lesson;
  let categoryTitle;
  let levelLabel;

  if (levelId === 'extras') {
    const extra = content.extras.items.find((i) => i.id === moduleId);
    lesson = {
      ...extra,
      content: {
        text: extra.desc,
        vocabulary: [],
        translation: ''
      },
      source: extra.source,
      type: extra.type
    };
    categoryTitle = content.extras.label;
    levelLabel = content.extras.label;
  } else {
    const levelData = content.levels[levelId];
    const categoryData = levelData.categories[categoryId];
    lesson = categoryData.lessons.find((l) => l.id === moduleId);
    categoryTitle = categoryData.title;
    levelLabel = levelData.label;
  }

  if (!lesson) {
    section.innerHTML = `
      <div class="module-detail">
        <button class="back-btn back-btn--glass" id="btn-back">
          ${createIcon(ArrowLeft, { size: 17 }).outerHTML} Retour
        </button>
        <div class="detail-card">
          <div class="detail-card__meta">Module introuvable</div>
          <h1 class="detail-card__title">Erreur</h1>
          <p class="detail-card__desc">Ce module n'est pas disponible.</p>
        </div>
      </div>
    `;
    section.querySelector('#btn-back').addEventListener('click', () => {
      onNavigate('home');
    });
    return section;
  }

  // Construire le HTML du contenu
  const contentHtml = buildContentHtml(lesson);

  section.innerHTML = `
    <div class="module-detail">
      <button class="back-btn back-btn--glass" id="btn-back">
        ${createIcon(ArrowLeft, { size: 17 }).outerHTML} Retour
      </button>

      <div class="detail-card">
        <div class="detail-card__icon">
          ${createIcon(ICON_MAP[lesson.type || 'book'] || BookOpen, { size: 26 }).outerHTML}
        </div>
        <span class="detail-card__meta">${levelLabel} · ${categoryTitle}</span>
        <h1 class="detail-card__title">${lesson.title}</h1>
        <p class="detail-card__desc">${lesson.desc}</p>

        ${lesson.audio ? renderAudioPlayer(lesson.id) : ''}

        ${contentHtml}

        <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #E2E8F0;">
          <p style="font-size: 12px; color: #94A3B8; margin: 0;">
            Source : <a href="${lesson.source}" target="_blank" rel="noopener" style="color: #0487D2; text-decoration: underline;">rong-chang.com</a>
          </p>
        </div>
      </div>
    </div>
  `;

  section.querySelector('#btn-back').addEventListener('click', () => {
    onNavigate('home');
  });

  // Initialiser l'audio après le rendu
  setTimeout(() => initAudio(lesson.id), 50);

  return section;
}

function renderAudioPlayer(lessonId) {
  // URL audio depuis eslfast.com (liens réels du site)
  const audioUrl = `https://www.eslfast.com/easydialogs/audio/${lessonId}.mp3`;

  return `
    <div class="audio-section" style="margin: 20px 0;">
      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
        <span style="font-size: 14px; font-weight: 600; color: var(--text-h);">🔊 Écouter l'audio</span>
      </div>
      <audio id="audio-${lessonId}" preload="none" style="width: 100%; max-width: 400px;">
        <source src="${audioUrl}" type="audio/mpeg">
        Votre navigateur ne supporte pas l'audio.
      </audio>
      <div style="margin-top: 8px; font-size: 12px; color: #94A3B8;">
        Fichier MP3 depuis eslfast.com
      </div>
    </div>
  `;
}

function initAudio(lessonId) {
  const audioEl = document.getElementById(`audio-${lessonId}`);
  if (!audioEl) return;

  audioEl.addEventListener('error', (e) => {
    console.warn('Audio non disponible pour', lessonId, e);
    const container = audioEl.parentNode;
    if (container) {
      container.innerHTML = `
        <div style="background: rgba(235, 144, 8, 0.1); border: 1px solid rgba(235, 144, 8, 0.2); border-radius: 10px; padding: 16px; text-align: center;">
          <div style="font-size: 14px; color: #EB9008; font-weight: 600;">Audio non disponible</div>
          <div style="font-size: 12px; color: #64748B; margin-top: 6px;">Le fichier MP3 n'a pas pu être chargé depuis eslfast.com</div>
        </div>
      `;
    }
  });
}

function buildContentHtml(lesson) {
  const content = lesson.content;
  let html = '';

  // --- DIALOGUE (A / B) ---
  if (content.dialogue && content.dialogue.length > 0) {
    html += `
      <div class="lesson-content-card">
        <h3 style="display: flex; align-items: center; gap: 8px;">
          ${createIcon(Mic, { size: 18 }).outerHTML} Dialogue
        </h3>
        ${content.dialogue.map((d, i) => `
          <div style="display: flex; gap: 12px; margin-bottom: 14px; padding-left: 16px; border-left: 4px solid ${d.speaker === 'A' ? '#0487D2' : '#6F8930'};">
            <span style="font-weight: 700; color: ${d.speaker === 'A' ? '#0487D2' : '#6F8930'}; font-size: 14px; white-space: nowrap;">${d.speaker}:</span>
            <span style="color: #08060d; line-height: 150%;">${d.text}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  // --- TEXTE (reading, dictation) ---
  if (content.text) {
    html += `
      <div class="lesson-content-card">
        <h3 style="display: flex; align-items: center; gap: 8px;">
          ${createIcon(BookOpen, { size: 18 }).outerHTML} Texte à lire
        </h3>
        <p style="font-size: 17px; line-height: 170%; color: #08060d; white-space: pre-wrap;">${content.text}</p>
      </div>
    `;
  }

  // --- VOCABULAIRE ---
  if (content.vocabulary && content.vocabulary.length > 0) {
    html += `
      <div class="lesson-content-card">
        <h3 style="display: flex; align-items: center; gap: 8px;">
          ${createIcon(CheckCircle2, { size: 18 }).outerHTML} Vocabulaire (${content.vocabulary.length} mots)
        </h3>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
          ${content.vocabulary.map((w) => `
            <span style="background: rgba(4, 135, 210, 0.1); color: #0487D2; border: 1px solid rgba(4, 135, 210, 0.2); border-radius: 10px; padding: 8px 14px; font-size: 14px; font-weight: 500; display: inline-block;">${w}</span>
          `).join('')}
        </div>
      </div>
    `;
  }

  // --- TRADUCTION ---
  if (content.translation) {
    html += `
      <div class="lesson-content-card">
        <h3 style="display: flex; align-items: center; gap: 8px;">
          ${createIcon(PenLine, { size: 18 }).outerHTML} Traduction en français
        </h3>
        <p style="font-style: italic; color: #64748B; font-size: 16px; line-height: 160%;">${content.translation}</p>
      </div>
    `;
  }

  // --- Si aucun contenu détaillé ---
  if (!html) {
    html += `
      <div class="lesson-content-card">
        <h3>Contenu de la leçon</h3>
        <p>Le contenu détaillé de cette leçon sera disponible prochainement.</p>
        <p><small>Source : ${lesson.source}</small></p>
      </div>
    `;
  }

  return html;
}
