import { ArrowLeft, Mic, BookOpen, PenLine, Sparkles, Music, Plane, Volume2, VolumeX, CheckCircle2 } from 'lucide';
import { createIconEl } from '../utils/icons.js';
import { coursesContent, getModuleContent, getExtraContent, getFallbackContent } from '../data/coursesContent.js';
import { playAudio, stopAudio, pauseAudio, resumeAudio, isPlaying, getCurrentAudioId, setVolume, getVolume, audioExists } from '../data/audioService.js';
import { markDialogueCompleted, isDialogueCompleted } from '../data/db.js';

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
        categoryTitle = coursesContent.extras?.label || 'Extras';
        levelLabel = coursesContent.extras?.label || 'Extras';
      } else {
        lesson = getFallbackContent(moduleId, 'extras', 'extras');
        categoryTitle = 'Extras';
        levelLabel = 'Extras';
        isFallback = true;
      }
    } else {
      const content = getModuleContent(levelId, categoryId, moduleId);
      if (content) {
        lesson = content;
        const levelLabels = { beginners: 'Beginners', intermediate: 'Intermediate' };
        const categoryLabels = {
          speaking: 'Speaking & Conversations',
          reading: 'Reading & Stories',
          grammar: 'Grammar & Writing'
        };
        const levelData = coursesContent.levels?.[levelId];
        const categoryData = levelData?.categories?.[categoryId];
        categoryTitle = categoryData ? categoryData.title : (categoryLabels[categoryId] || categoryId);
        levelLabel = levelData ? levelData.label : (levelLabels[levelId] || levelId);
      } else if (fallbackContent) {
        lesson = fallbackContent;
        categoryTitle = categoryId;
        levelLabel = levelId;
        isFallback = true;
      } else {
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
    stopAudio();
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

  // Audio player (uniquement si le fichier audio existe localement)
  if (lesson.audio && lesson.audioFile) {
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

    // Contrôles audio
    const controls = document.createElement('div');
    controls.style.display = 'flex';
    controls.style.alignItems = 'center';
    controls.style.gap = '8px';
    controls.style.flexWrap = 'wrap';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'audio-btn';
    playBtn.textContent = '▶ Jouer';
    playBtn.style.background = '#0487D2';
    playBtn.style.color = 'white';
    playBtn.style.border = 'none';
    playBtn.style.padding = '10px 20px';
    playBtn.style.borderRadius = '8px';
    playBtn.style.cursor = 'pointer';
    playBtn.style.fontWeight = '600';

    const pauseBtn = document.createElement('button');
    pauseBtn.type = 'button';
    pauseBtn.className = 'audio-btn';
    pauseBtn.textContent = '⏸ Pause';
    pauseBtn.style.background = '#64748B';
    pauseBtn.style.color = 'white';
    pauseBtn.style.border = 'none';
    pauseBtn.style.padding = '10px 20px';
    pauseBtn.style.borderRadius = '8px';
    pauseBtn.style.cursor = 'pointer';
    pauseBtn.style.fontWeight = '600';
    pauseBtn.style.display = 'none';

    const stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.className = 'audio-btn';
    stopBtn.textContent = '⏹ Stop';
    stopBtn.style.background = '#EB9008';
    stopBtn.style.color = 'white';
    stopBtn.style.border = 'none';
    stopBtn.style.padding = '10px 20px';
    stopBtn.style.borderRadius = '8px';
    stopBtn.style.cursor = 'pointer';
    stopBtn.style.fontWeight = '600';
    stopBtn.style.display = 'none';

    const volumeBtn = document.createElement('button');
    volumeBtn.type = 'button';
    volumeBtn.className = 'audio-btn';
    volumeBtn.textContent = '🔊';
    volumeBtn.style.background = '#F1F5F9';
    volumeBtn.style.color = '#64748B';
    volumeBtn.style.border = '1px solid #E2E8F0';
    volumeBtn.style.padding = '10px 20px';
    volumeBtn.style.borderRadius = '8px';
    volumeBtn.style.cursor = 'pointer';

    controls.appendChild(playBtn);
    controls.appendChild(pauseBtn);
    controls.appendChild(stopBtn);
    controls.appendChild(volumeBtn);
    audioSection.appendChild(controls);

    const audioStatus = document.createElement('div');
    audioStatus.style.marginTop = '8px';
    audioStatus.style.fontSize = '12px';
    audioStatus.style.color = '#94A3B8';
    audioStatus.textContent = 'Vérification du fichier audio…';
    audioSection.appendChild(audioStatus);

    container.appendChild(audioSection);

    // Vérifier si l'audio existe localement
    audioExists(lesson.audioFile).then((exists) => {
      if (exists) {
        audioStatus.textContent = 'Fichier audio disponible localement';
        audioStatus.style.color = '#6F8930';

        playBtn.addEventListener('click', async () => {
          try {
            await playAudio(lesson.audioFile, lesson.id);
            playBtn.style.display = 'none';
            pauseBtn.style.display = 'inline-flex';
            stopBtn.style.display = 'inline-flex';
            audioStatus.textContent = 'Lecture en cours…';
            audioStatus.style.color = '#0487D2';
          } catch (err) {
            audioStatus.textContent = 'Erreur de lecture : ' + err.message;
            audioStatus.style.color = '#D32F2F';
          }
        });

        pauseBtn.addEventListener('click', () => {
          pauseAudio();
          playBtn.style.display = 'inline-flex';
          pauseBtn.style.display = 'none';
          audioStatus.textContent = 'En pause';
          audioStatus.style.color = '#64748B';
        });

        stopBtn.addEventListener('click', () => {
          stopAudio();
          playBtn.style.display = 'inline-flex';
          pauseBtn.style.display = 'none';
          stopBtn.style.display = 'none';
          audioStatus.textContent = 'Arrêté';
          audioStatus.style.color = '#64748B';
        });

        volumeBtn.addEventListener('click', () => {
          const currentVol = getVolume();
          const newVol = currentVol > 0 ? 0 : 0.8;
          setVolume(newVol);
          volumeBtn.textContent = newVol > 0 ? '🔊' : '🔇';
          volumeBtn.style.background = newVol > 0 ? '#F1F5F9' : '#E2E8F0';
        });

        // Marquer comme terminé quand l'audio se termine (géré par audioService.onended)
        // On ajoute un écouteur pour marquer le dialogue comme terminé
        const originalOnEnded = null;
        // Utiliser un événement personnalisé ou simplement marquer manuellement
        const markCompleteBtn = document.createElement('button');
        markCompleteBtn.type = 'button';
        markCompleteBtn.textContent = '✅ Marquer comme terminé';
        markCompleteBtn.style.background = '#F1F5F9';
        markCompleteBtn.style.color = '#64748B';
        markCompleteBtn.style.border = '1px solid #E2E8F0';
        markCompleteBtn.style.padding = '8px 16px';
        markCompleteBtn.style.borderRadius = '8px';
        markCompleteBtn.style.cursor = 'pointer';
        markCompleteBtn.style.fontSize = '13px';
        markCompleteBtn.style.marginTop = '10px';
        markCompleteBtn.addEventListener('click', async () => {
          try {
            await markDialogueCompleted(lesson.id, lesson.title);
            markCompleteBtn.textContent = '✅ Terminée';
            markCompleteBtn.style.background = '#D1FAE5';
            markCompleteBtn.style.color = '#065F46';
            markCompleteBtn.style.borderColor = '#86EFAC';
            markCompleteBtn.disabled = true;
          } catch (err) {
            console.error('Erreur marquage:', err);
          }
        });
        audioSection.appendChild(markCompleteBtn);

        // Vérifier si déjà terminé
        isDialogueCompleted(lesson.id).then((completed) => {
          if (completed) {
            markCompleteBtn.textContent = '✅ Terminée';
            markCompleteBtn.style.background = '#D1FAE5';
            markCompleteBtn.style.color = '#065F46';
            markCompleteBtn.style.borderColor = '#86EFAC';
            markCompleteBtn.disabled = true;
          }
        });

      } else {
        audioStatus.textContent = 'Fichier audio non trouvé localement';
        audioStatus.style.color = '#EB9008';
        audioSection.innerHTML = '<div style="background: rgba(235, 144, 8, 0.1); border: 1px solid rgba(235, 144, 8, 0.2); border-radius: 10px; padding: 16px; text-align: center;"><div style="font-size: 14px; color: #EB9008; font-weight: 600;">Audio non disponible</div><div style="font-size: 12px; color: #64748B; margin-top: 6px;">Ajoutez le fichier MP3 dans src/assets/audio/' + lesson.audioFile + '</div></div>';
      }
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
  if (!lesson || !lesson.content) {
    return '<div class="lesson-content-card"><h3>Contenu de la leçon</h3><p>Aucun contenu détaillé disponible pour cette leçon.</p></div>';
  }

  const c = lesson.content;
  let html = '';

  // Dialogue
  if (c.dialogue && Array.isArray(c.dialogue) && c.dialogue.length > 0) {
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
