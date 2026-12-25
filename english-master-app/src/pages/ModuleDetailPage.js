import { ArrowLeft, Mic, BookOpen, PenLine, Sparkles, Music, Plane } from 'lucide';
import { createIconEl } from '../utils/icons.js';
import { coursesContent, getModuleContent, getExtraContent, getFallbackContent } from '../data/coursesContent.js';

const ICON_MAP = {
  mic: Mic,
  book: BookOpen,
  pen: PenLine,
  plane: Plane,
  sparkles: Sparkles,
  music: Music
};

function getIconEl(iconName, size = 26) {
  const Icon = ICON_MAP[iconName] || BookOpen;
  return createIconEl(Icon, { size });
}

export function renderModuleDetailPage(moduleId, levelId, categoryId, onNavigate, profile, fallbackContent = null) {
  const section = document.createElement('section');
  section.className = 'page page--module-detail';

  try {
    let lesson;
    let categoryTitle;
    let levelLabel;
    let isFallback = false;

    if (levelId === 'extras') {
      const extra = getExtraContent(moduleId);
      if (extra) {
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
        categoryTitle = coursesContent.extras.label;
        levelLabel = coursesContent.extras.label;
      } else {
        // Fallback pour extra manquant
        lesson = getFallbackContent(moduleId, 'extras', 'extras');
        categoryTitle = 'Extras';
        levelLabel = 'Extras';
        isFallback = true;
      }
    } else {
      const content = getModuleContent(levelId, categoryId, moduleId);
      if (content) {
        lesson = content;
        const levelData = coursesContent.levels[levelId];
        const categoryData = levelData.categories[categoryId];
        categoryTitle = categoryData ? categoryData.title : categoryId;
        levelLabel = levelData ? levelData.label : levelId;
      } else if (fallbackContent) {
        lesson = fallbackContent;
        categoryTitle = categoryId;
        levelLabel = levelId;
        isFallback = true;
      } else {
        // Fallback intelligent : générer un contenu par défaut
        lesson = getFallbackContent(moduleId, levelId, categoryId);
        categoryTitle = categoryId;
        levelLabel = levelId;
        isFallback = true;
      }
    }

    buildUI(section, lesson, levelLabel, categoryTitle, onNavigate, isFallback);

  } catch (err) {
    console.error('Erreur ModuleDetailPage:', err);
    section.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'detail-card';
    card.style.padding = '40px 20px';
    card.style.textAlign = 'center';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.style.marginBottom = '20px';
    backBtn.appendChild(getIconEl('book', 17));
    backBtn.appendChild(document.createTextNode(' Retour'));
    backBtn.addEventListener('click', () => {
      onNavigate('home');
    });

    const h1 = document.createElement('h1');
    h1.className = 'detail-card__title';
    h1.textContent = 'Module non disponible';
    h1.style.color = '#0487D2';

    const p = document.createElement('p');
    p.className = 'detail-card__desc';
    p.textContent = 'Une erreur est survenue lors du chargement de ce contenu.';
    p.style.color = '#64748B';
    p.style.marginTop = '12px';

    card.appendChild(backBtn);
    card.appendChild(h1);
    card.appendChild(p);
    section.appendChild(card);
  }

  return section;
}

function buildUI(section, lesson, levelLabel, categoryTitle, onNavigate, isFallback = false) {
  section.innerHTML = '';

  const container = document.createElement('div');
  container.className = 'module-detail';
  section.appendChild(container);

  // Bouton retour
  const backBtn = document.createElement('button');
  backBtn.type = 'button';
  backBtn.className = 'back-btn back-btn--glass';
  backBtn.appendChild(getIconEl('book', 17));
  backBtn.appendChild(document.createTextNode(' Retour'));
  backBtn.addEventListener('click', () => {
    onNavigate('home');
  });
  container.appendChild(backBtn);

  // Carte principale
  const card = document.createElement('div');
  card.className = 'detail-card';
  container.appendChild(card);

  // Icône
  const iconWrap = document.createElement('div');
  iconWrap.className = 'detail-card__icon';
  iconWrap.appendChild(getIconEl(lesson.type || 'book', 26));
  card.appendChild(iconWrap);

  // Méta
  const meta = document.createElement('span');
  meta.className = 'detail-card__meta';
  meta.textContent = levelLabel + ' · ' + categoryTitle;
  card.appendChild(meta);

  // Titre
  const title = document.createElement('h1');
  title.className = 'detail-card__title';
  title.textContent = lesson.title;
  card.appendChild(title);

  // Description
  const desc = document.createElement('p');
  desc.className = 'detail-card__desc';
  desc.textContent = lesson.desc;
  card.appendChild(desc);

  // Badge fallback si contenu à venir
  if (isFallback) {
    const fallbackBadge = document.createElement('span');
    fallbackBadge.className = 'fallback-badge';
    fallbackBadge.textContent = 'Contenu à venir';
    fallbackBadge.style.background = 'rgba(235, 144, 8, 0.1)';
    fallbackBadge.style.color = '#EB9008';
    fallbackBadge.style.border = '1px solid rgba(235, 144, 8, 0.2)';
    fallbackBadge.style.borderRadius = '10px';
    fallbackBadge.style.padding = '4px 10px';
    fallbackBadge.style.fontSize = '11px';
    fallbackBadge.style.fontWeight = '700';
    fallbackBadge.style.marginTop = '10px';
    fallbackBadge.style.display = 'inline-block';
    card.appendChild(fallbackBadge);
  }

  // Audio
  if (lesson.audio) {
    const audioSection = document.createElement('div');
    audioSection.className = 'audio-section';
    audioSection.style.margin = '20px 0';

    const audioLabel = document.createElement('div');
    audioLabel.style.display = 'flex';
    audioLabel.style.alignItems = 'center';
    audioLabel.style.gap = '10px';
    audioLabel.style.marginBottom = '10px';
    const labelSpan = document.createElement('span');
    labelSpan.style.fontSize = '14px';
    labelSpan.style.fontWeight = '600';
    labelSpan.style.color = '#08060d';
    labelSpan.textContent = '🔊 Écouter l\'audio';
    audioLabel.appendChild(labelSpan);
    audioSection.appendChild(audioLabel);

    const audioEl = document.createElement('audio');
    audioEl.id = 'audio-' + lesson.id;
    audioEl.controls = true;
    audioEl.preload = 'none';
    audioEl.style.width = '100%';
    audioEl.style.maxWidth = '400px';
    const source = document.createElement('source');
    source.src = 'https://www.eslfast.com/easydialogs/audio/' + lesson.id + '.mp3';
    source.type = 'audio/mpeg';
    audioEl.appendChild(source);
    audioEl.innerHTML += 'Votre navigateur ne supporte pas l\'audio.';
    audioSection.appendChild(audioEl);

    const audioNote = document.createElement('div');
    audioNote.style.marginTop = '8px';
    audioNote.style.fontSize = '12px';
    audioNote.style.color = '#94A3B8';
    audioNote.textContent = 'Fichier MP3 depuis eslfast.com';
    audioSection.appendChild(audioNote);

    container.appendChild(audioSection);

    audioEl.addEventListener('error', function() {
      console.warn('Audio non disponible pour', lesson.id);
      audioSection.innerHTML = '<div style="background: rgba(235, 144, 8, 0.1); border: 1px solid rgba(235, 144, 8, 0.2); border-radius: 10px; padding: 16px; text-align: center;"><div style="font-size: 14px; color: #EB9008; font-weight: 600;">Audio non disponible</div><div style="font-size: 12px; color: #64748B; margin-top: 6px;">Le fichier MP3 n\'a pas pu être chargé depuis eslfast.com</div></div>';
    });
  }

  // Contenu détaillé
  const contentHtml = buildContentHtml(lesson);
  container.insertAdjacentHTML('beforeend', contentHtml);

  // Source
  const sourceDiv = document.createElement('div');
  sourceDiv.style.marginTop = '24px';
  sourceDiv.style.paddingTop = '20px';
  sourceDiv.style.borderTop = '1px solid #E2E8F0';
  const sourceP = document.createElement('p');
  sourceP.style.fontSize = '12px';
  sourceP.style.color = '#94A3B8';
  sourceP.style.margin = '0';
  sourceP.innerHTML = 'Source : <a href="' + (lesson.source || 'https://www.rong-chang.com/') + '" target="_blank" rel="noopener" style="color: #0487D2; text-decoration: underline;">rong-chang.com</a>';
  sourceDiv.appendChild(sourceP);
  container.appendChild(sourceDiv);
}

function buildContentHtml(lesson) {
  const c = lesson.content;
  let html = '';

  // Dialogue
  if (c.dialogue && c.dialogue.length > 0) {
    html += '<div class="lesson-content-card">';
    html += '<h3 style="display: flex; align-items: center; gap: 8px;">';
    html += getIconEl('mic', 18).outerHTML;
    html += ' Dialogue</h3>';
    c.dialogue.forEach(function(d) {
      html += '<div style="display: flex; gap: 12px; margin-bottom: 14px; padding-left: 16px; border-left: 4px solid ' + (d.speaker === 'A' ? '#0487D2' : '#6F8930') + ';">';
      html += '<span style="font-weight: 700; color: ' + (d.speaker === 'A' ? '#0487D2' : '#6F8930') + '; font-size: 14px; white-space: nowrap;">' + escapeHtml(d.speaker) + ':</span>';
      html += '<span style="color: #08060d; line-height: 150%;">' + escapeHtml(d.text) + '</span>';
      html += '</div>';
    });
    html += '</div>';
  }

  // Texte
  if (c.text) {
    html += '<div class="lesson-content-card">';
    html += '<h3 style="display: flex; align-items: center; gap: 8px;">';
    html += getIconEl('book', 18).outerHTML;
    html += ' Texte à lire</h3>';
    html += '<p style="font-size: 17px; line-height: 170%; color: #08060d; white-space: pre-wrap;">' + escapeHtml(c.text) + '</p>';
    html += '</div>';
  }

  // Vocabulaire
  if (c.vocabulary && c.vocabulary.length > 0) {
    html += '<div class="lesson-content-card">';
    html += '<h3 style="display: flex; align-items: center; gap: 8px;">';
    html += getIconEl('pen', 18).outerHTML;
    html += ' Vocabulaire (' + c.vocabulary.length + ' mots)</h3>';
    html += '<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">';
    c.vocabulary.forEach(function(w) {
      html += '<span style="background: rgba(4, 135, 210, 0.1); color: #0487D2; border: 1px solid rgba(4, 135, 210, 0.2); border-radius: 10px; padding: 8px 14px; font-size: 14px; font-weight: 500; display: inline-block;">' + escapeHtml(w) + '</span>';
    });
    html += '</div>';
    html += '</div>';
  }

  // Traduction
  if (c.translation) {
    html += '<div class="lesson-content-card">';
    html += '<h3 style="display: flex; align-items: center; gap: 8px;">';
    html += getIconEl('pen', 18).outerHTML;
    html += ' Traduction en français</h3>';
    html += '<p style="font-style: italic; color: #64748B; font-size: 16px; line-height: 160%;">' + escapeHtml(c.translation) + '</p>';
    html += '</div>';
  }

  if (!html) {
    html += '<div class="lesson-content-card"><h3>Contenu de la leçon</h3><p>Le contenu détaillé de cette leçon sera disponible prochainement.</p><p><small>Source : ' + escapeHtml(lesson.source || 'rong-chang.com') + '</small></p></div>';
  }

  return html;
}

function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
