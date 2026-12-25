import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Languages,
  Play,
  Square,
  Volume2
} from 'lucide';
import { SPEAK_KINDERGARTEN_LESSONS } from '../data/speakKindergarten.js';
import { createIcon } from '../utils/icons.js';
import { loadKindergartenDone, markKindergartenLessonDone } from '../utils/storage.js';

const GROUPS = [
  { id: '1-15', label: '1 – 15' },
  { id: '16-30', label: '16 – 30' },
  { id: '31-60', label: '31 – 60' }
];

export function renderSpeakKindergartenPage(onNavigate) {
  const section = document.createElement('section');
  section.className = 'page page--kindergarten';

  let activeGroup = '1-15';
  let activeLessonId = null; // null = list view, 1..60 = detail view
  let rate = 1; // 1 | 0.75
  let showFr = false;
  let playingAll = false;
  let speakingIndex = -1;
  let selectedQuizChoice = null;

  function stopSpeech() {
    playingAll = false;
    speakingIndex = -1;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speakText(text, onEnd) {
    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    utter.onend = () => {
      if (onEnd) onEnd();
    };
    utter.onerror = () => {
      if (onEnd) onEnd();
    };
    window.speechSynthesis.speak(utter);
  }

  function highlightActiveBubble() {
    const bubbles = section.querySelectorAll('.kg-bubble');
    bubbles.forEach((b, idx) => {
      b.classList.toggle('is-speaking', idx === speakingIndex);
    });
  }

  function playAllLines(lesson) {
    if (playingAll) {
      stopSpeech();
      render();
      return;
    }
    playingAll = true;
    let idx = 0;

    function nextLine() {
      if (!playingAll || idx >= lesson.dialogue.length) {
        playingAll = false;
        speakingIndex = -1;
        highlightActiveBubble();
        const listenBtn = section.querySelector('#kg-listen-all');
        if (listenBtn) {
          listenBtn.innerHTML = '';
          listenBtn.appendChild(createIcon(Play, { size: 15 }));
          listenBtn.appendChild(document.createTextNode('Écouter tout'));
        }
        return;
      }
      speakingIndex = idx;
      highlightActiveBubble();
      const line = lesson.dialogue[idx];
      idx += 1;
      speakText(line.en, nextLine);
    }

    const listenBtn = section.querySelector('#kg-listen-all');
    if (listenBtn) {
      listenBtn.innerHTML = '';
      listenBtn.appendChild(createIcon(Square, { size: 14 }));
      listenBtn.appendChild(document.createTextNode('Arrêter'));
    }
    nextLine();
  }

  function renderListView() {
    stopSpeech();
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero: true } }));
    section.innerHTML = '';

    const doneIds = loadKindergartenDone();

    // Header
    const header = document.createElement('header');
    header.className = 'kg-header';

    const topRow = document.createElement('div');
    topRow.className = 'kg-header__top';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.appendChild(createIcon(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode('Retour'));
    backBtn.addEventListener('click', () => {
      stopSpeech();
      onNavigate('home');
    });

    const counter = document.createElement('span');
    counter.className = 'kg-progress-pill';
    counter.textContent = `${doneIds.length} / 60 terminées`;

    topRow.appendChild(backBtn);
    topRow.appendChild(counter);

    const title = document.createElement('h1');
    title.className = 'kg-header__title';
    title.textContent = 'Speak Kindergarten English';

    header.appendChild(topRow);
    header.appendChild(title);
    section.appendChild(header);

    // 3 Group Filter Pills
    const tabs = document.createElement('div');
    tabs.className = 'kg-group-tabs';
    tabs.setAttribute('role', 'tablist');

    GROUPS.forEach((grp) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = `kg-group-tab${activeGroup === grp.id ? ' is-active' : ''}`;
      btn.setAttribute('aria-selected', activeGroup === grp.id ? 'true' : 'false');
      btn.textContent = grp.label;
      btn.addEventListener('click', () => {
        if (activeGroup === grp.id) return;
        activeGroup = grp.id;
        render();
      });
      tabs.appendChild(btn);
    });
    section.appendChild(tabs);

    // Lessons List
    const list = document.createElement('div');
    list.className = 'kg-lesson-list';

    const filtered = SPEAK_KINDERGARTEN_LESSONS.filter((l) => l.group === activeGroup);
    filtered.forEach((lesson) => {
      const isDone = doneIds.includes(lesson.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'kg-lesson-card';

      const badge = document.createElement('span');
      badge.className = 'kg-lesson-badge';
      badge.textContent = String(lesson.id).padStart(2, '0');

      const titleEl = document.createElement('span');
      titleEl.className = 'kg-lesson-title';
      titleEl.textContent = lesson.title;

      const rightWrap = document.createElement('span');
      rightWrap.className = 'kg-lesson-right';
      if (isDone) {
        const check = createIcon(CheckCircle2, { size: 18, className: 'kg-done-icon' });
        rightWrap.appendChild(check);
      }
      rightWrap.appendChild(createIcon(ChevronRight, { size: 18, className: 'row-chevron' }));

      card.appendChild(badge);
      card.appendChild(titleEl);
      card.appendChild(rightWrap);

      card.addEventListener('click', () => {
        activeLessonId = lesson.id;
        selectedQuizChoice = null;
        showFr = false;
        render();
      });

      list.appendChild(card);
    });

    section.appendChild(list);
  }

  function renderDetailView() {
    window.dispatchEvent(new CustomEvent('inges-header-mode', { detail: { isHero: true } }));
    section.innerHTML = '';

    const lesson = SPEAK_KINDERGARTEN_LESSONS.find((l) => l.id === activeLessonId);
    if (!lesson) {
      activeLessonId = null;
      renderListView();
      return;
    }

    // Header
    const header = document.createElement('header');
    header.className = 'kg-header';

    const topRow = document.createElement('div');
    topRow.className = 'kg-header__top';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.appendChild(createIcon(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode('Leçons'));
    backBtn.addEventListener('click', () => {
      stopSpeech();
      activeLessonId = null;
      render();
    });

    const lessonBadge = document.createElement('span');
    lessonBadge.className = 'kg-progress-pill';
    lessonBadge.textContent = `Leçon ${lesson.id} / 60`;

    topRow.appendChild(backBtn);
    topRow.appendChild(lessonBadge);

    const title = document.createElement('h1');
    title.className = 'kg-header__title';
    title.textContent = lesson.title;

    header.appendChild(topRow);
    header.appendChild(title);
    section.appendChild(header);

    // Compact Action Bar
    const actions = document.createElement('div');
    actions.className = 'kg-actions-bar';

    const listenAllBtn = document.createElement('button');
    listenAllBtn.type = 'button';
    listenAllBtn.id = 'kg-listen-all';
    listenAllBtn.className = 'kg-action-btn kg-action-btn--primary';
    listenAllBtn.appendChild(createIcon(playingAll ? Square : Play, { size: 15 }));
    listenAllBtn.appendChild(document.createTextNode(playingAll ? 'Arrêter' : 'Écouter tout'));
    listenAllBtn.addEventListener('click', () => playAllLines(lesson));

    const speedBtn = document.createElement('button');
    speedBtn.type = 'button';
    speedBtn.className = `kg-action-btn${rate === 0.75 ? ' is-active' : ''}`;
    speedBtn.textContent = rate === 1 ? '1x' : '0.75x';
    speedBtn.title = 'Vitesse de lecture';
    speedBtn.addEventListener('click', () => {
      rate = rate === 1 ? 0.75 : 1;
      speedBtn.textContent = rate === 1 ? '1x' : '0.75x';
      speedBtn.classList.toggle('is-active', rate === 0.75);
    });

    const frBtn = document.createElement('button');
    frBtn.type = 'button';
    frBtn.className = `kg-action-btn${showFr ? ' is-active' : ''}`;
    frBtn.appendChild(createIcon(Languages, { size: 15 }));
    frBtn.appendChild(document.createTextNode('Traduction FR'));
    frBtn.addEventListener('click', () => {
      showFr = !showFr;
      frBtn.classList.toggle('is-active', showFr);
      section.querySelectorAll('.kg-bubble__fr').forEach((el) => {
        el.hidden = !showFr;
      });
    });

    actions.appendChild(listenAllBtn);
    actions.appendChild(speedBtn);
    actions.appendChild(frBtn);
    section.appendChild(actions);

    // Dialogue Bubbles (Alternating A left, B right)
    const chatWrap = document.createElement('div');
    chatWrap.className = 'kg-chat';

    lesson.dialogue.forEach((line, idx) => {
      const isRight = line.speaker === 'B';
      const bubble = document.createElement('div');
      bubble.className = `kg-bubble ${isRight ? 'kg-bubble--right' : 'kg-bubble--left'}${idx === speakingIndex ? ' is-speaking' : ''}`;

      const topLine = document.createElement('div');
      topLine.className = 'kg-bubble__top';

      const speakerTag = document.createElement('span');
      speakerTag.className = 'kg-bubble__speaker';
      speakerTag.textContent = line.speaker;

      const speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'kg-bubble__speak';
      speakBtn.setAttribute('aria-label', `Écouter : ${line.en}`);
      speakBtn.appendChild(createIcon(Volume2, { size: 15 }));
      speakBtn.addEventListener('click', () => {
        stopSpeech();
        speakingIndex = idx;
        highlightActiveBubble();
        speakText(line.en, () => {
          speakingIndex = -1;
          highlightActiveBubble();
        });
      });

      topLine.appendChild(speakerTag);
      topLine.appendChild(speakBtn);

      const enText = document.createElement('p');
      enText.className = 'kg-bubble__en';
      enText.textContent = line.en;

      const frText = document.createElement('p');
      frText.className = 'kg-bubble__fr';
      frText.textContent = line.fr;
      frText.hidden = !showFr;

      bubble.appendChild(topLine);
      bubble.appendChild(enText);
      bubble.appendChild(frText);
      chatWrap.appendChild(bubble);
    });
    section.appendChild(chatWrap);

    // Mots clés (3 chips)
    const vocabBlock = document.createElement('div');
    vocabBlock.className = 'kg-block';
    vocabBlock.innerHTML = '<h2 class="kg-block__title">Mots clés</h2>';

    const vocabGrid = document.createElement('div');
    vocabGrid.className = 'kg-vocab-list';
    lesson.vocab.forEach((v) => {
      const chip = document.createElement('div');
      chip.className = 'kg-vocab-chip';
      chip.innerHTML = `<strong>${v.en}</strong><span>${v.fr}</span>`;
      vocabGrid.appendChild(chip);
    });
    vocabBlock.appendChild(vocabGrid);
    section.appendChild(vocabBlock);

    // Mini-quiz (1 question)
    const quizBlock = document.createElement('div');
    quizBlock.className = 'kg-block';
    quizBlock.innerHTML = `
      <h2 class="kg-block__title">Mini-quiz</h2>
      <p class="kg-quiz-q"></p>
      <div class="kg-quiz-options"></div>
    `;
    quizBlock.querySelector('.kg-quiz-q').textContent = lesson.quickCheck.question;
    const optionsWrap = quizBlock.querySelector('.kg-quiz-options');

    function renderQuizOptions() {
      optionsWrap.innerHTML = '';
      lesson.quickCheck.options.forEach((opt, optIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        let stateClass = '';
        if (selectedQuizChoice !== null) {
          if (optIdx === lesson.quickCheck.correctIndex) {
            stateClass = ' is-correct';
          } else if (optIdx === selectedQuizChoice) {
            stateClass = ' is-wrong';
          }
        }
        btn.className = `kg-quiz-opt${stateClass}`;
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          selectedQuizChoice = optIdx;
          renderQuizOptions();
        });
        optionsWrap.appendChild(btn);
      });
    }
    renderQuizOptions();
    section.appendChild(quizBlock);

    // Bottom Next Lesson CTA
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'kg-next-btn';
    const hasNext = lesson.id < 60;
    nextBtn.appendChild(document.createTextNode(hasNext ? 'Leçon suivante' : 'Terminer le module'));
    nextBtn.appendChild(createIcon(hasNext ? ArrowRight : CheckCircle2, { size: 18 }));

    nextBtn.addEventListener('click', () => {
      stopSpeech();
      markKindergartenLessonDone(lesson.id);
      if (hasNext) {
        const nextLesson = SPEAK_KINDERGARTEN_LESSONS.find((l) => l.id === lesson.id + 1);
        activeLessonId = lesson.id + 1;
        if (nextLesson) activeGroup = nextLesson.group;
        selectedQuizChoice = null;
        showFr = false;
        render();
      } else {
        activeLessonId = null;
        render();
      }
    });

    section.appendChild(nextBtn);
  }

  function render() {
    if (activeLessonId !== null) {
      renderDetailView();
    } else {
      renderListView();
    }
    const mainEl = section.closest('.app-main');
    if (mainEl) mainEl.scrollTop = 0;
  }

  render();
  return section;
}
