import { ArrowLeft, CheckCircle2, RefreshCw } from 'lucide';
import { createIconEl } from '../utils/icons.js';
import { exercisesData } from '../data/exercisesData.js';

const MODE_LABELS = {
  scramble: 'Phrases mélangées',
  dictation: 'Dictée audio',
  fill_blank: 'Textes à trous',
  transform: 'Transformations',
  error_hunt: 'Chasse à l\'erreur'
};

const MODE_ICONS = {
  scramble: '🔀',
  dictation: '🎧',
  fill_blank: '📝',
  transform: '🔄',
  error_hunt: '🔍'
};

const EXERCISES = [
  {
    id: 'ex-present-simple-1',
    question: "She ______ (wake up) at 7 every day.",
    options: ["wake up", "wakes up", "waking up", "woke up"],
    correct: 1,
    explanation: "Avec la 3e personne du singulier (she), on ajoute -s au verbe au présent simple."
  },
  {
    id: 'ex-present-continuous-1',
    question: "Look! The children ______ (play) in the garden.",
    options: ["play", "plays", "are playing", "played"],
    correct: 2,
    explanation: "L'action se passe maintenant → présent continu (be + verbe-ing)."
  },
  {
    id: 'ex-present-perfect-1',
    question: "I ______ (never / be) to London.",
    options: ["have never been", "has never been", "was never", "will never be"],
    correct: 0,
    explanation: "Présent perfect = have/has + participe passé (been)."
  },
  {
    id: 'ex-past-simple-1',
    question: "They ______ (go) to school yesterday.",
    options: ["go", "goes", "went", "going"],
    correct: 2,
    explanation: "Hier → passé simple. Went est le passé de go."
  },
  {
    id: 'ex-future-simple-1',
    question: "It ______ (rain) tomorrow.",
    options: ["rains", "is raining", "will rain", "rained"],
    correct: 2,
    explanation: "Prédiction météo → will + verbe base."
  },
  {
    id: 'ex-scramble-1',
    question: "Remettez dans l'ordre : morning / up / wakes / He / every / day / at / 7",
    options: ["He wakes up every day at 7.", "He at 7 every day wakes up.", "Every day at 7 He wakes up."],
    correct: 0,
    explanation: "Ordre correct : Sujet + verbe + complément + heure."
  },
  {
    id: 'ex-dictation-1',
    category: 'dictation',
    question: "Écrivez ce que vous entendez : 'The cat is on the mat.'",
    options: ["The cat is on the mat.", "The cat is in the mat.", "The dog is on the mat."],
    correct: 0,
    explanation: "Phrase correcte : The cat is on the mat."
  }
];

export function renderExercisePage(onNavigate, profile, exerciseMode = null) {
  const section = document.createElement('section');
  section.className = 'page page--exercises';

  // Filtrer les exercices par mode si spécifié
  let filteredExercises = EXERCISES;
  let modeTitle = 'Exercices';
  let modeIcon = '📚';

  if (exerciseMode && MODE_LABELS[exerciseMode]) {
    filteredExercises = EXERCISES.filter(e => e.category === exerciseMode || e.id.includes(exerciseMode));
    // Si aucun exercice ne correspond exactement, garder tous les exercices mais avec le titre du mode
    if (filteredExercises.length === 0) {
      filteredExercises = EXERCISES;
    }
    modeTitle = MODE_LABELS[exerciseMode];
    modeIcon = MODE_ICONS[exerciseMode] || '📚';
  }

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function renderExercise() {
    section.innerHTML = '';

    const container = document.createElement('div');
    container.className = 'exercise-page';
    section.appendChild(container);

    const ex = filteredExercises[currentIndex];

    // En-tête
    const header = document.createElement('div');
    header.className = 'exercise-header';
    container.appendChild(header);

    const headerTop = document.createElement('div');
    headerTop.style.display = 'flex';
    headerTop.style.justifyContent = 'space-between';
    headerTop.style.alignItems = 'center';
    headerTop.style.marginBottom = '16px';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.id = 'btn-back';
    backBtn.appendChild(createIconEl(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode(' Retour'));
    backBtn.addEventListener('click', () => {
      onNavigate('exercises');
    });
    headerTop.appendChild(backBtn);

    const progress = document.createElement('span');
    progress.style.fontSize = '13px';
    progress.style.color = '#94A3B8';
    progress.style.fontWeight = '500';
    progress.textContent = 'Exercice ' + (currentIndex + 1) + ' / ' + filteredExercises.length;
    headerTop.appendChild(progress);
    header.appendChild(headerTop);

    const h1 = document.createElement('h1');
    h1.textContent = modeIcon + ' ' + modeTitle;
    header.appendChild(h1);

    const p = document.createElement('p');
    p.textContent = 'Choisis la bonne réponse pour compléter la phrase.';
    header.appendChild(p);

    // Progression
    const progDiv = document.createElement('div');
    progDiv.style.background = 'rgba(4, 135, 210, 0.05)';
    progDiv.style.border = '1px solid rgba(4, 135, 210, 0.1)';
    progDiv.style.borderRadius = '10px';
    progDiv.style.padding = '14px';
    progDiv.style.marginBottom = '24px';
    progDiv.style.fontSize = '13px';
    progDiv.style.color = '#64748B';
    progDiv.textContent = 'Progression : ' + (currentIndex + 1) + ' / ' + filteredExercises.length + ' · Score : ' + score + ' / ' + filteredExercises.length;
    container.appendChild(progDiv);

    // Carte exercice
    const card = document.createElement('div');
    card.className = 'exercise-card';
    container.appendChild(card);

    const question = document.createElement('p');
    question.className = 'exercise-question';
    question.textContent = (currentIndex + 1) + '. ' + ex.question;
    card.appendChild(question);

    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'exercise-options';
    optionsContainer.id = 'options-container';
    card.appendChild(optionsContainer);

    ex.options.forEach(function(opt, i) {
      const label = document.createElement('label');
      label.className = 'exercise-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = i;
      label.appendChild(input);
      label.appendChild(document.createTextNode(' ' + opt));
      optionsContainer.appendChild(label);
    });

    const feedback = document.createElement('div');
    feedback.className = 'exercise-feedback';
    feedback.id = 'feedback';
    card.appendChild(feedback);

    const btnGroup = document.createElement('div');
    btnGroup.style.marginTop = '20px';
    btnGroup.style.display = 'flex';
    btnGroup.style.gap = '10px';
    card.appendChild(btnGroup);

    function updateButtons() {
      btnGroup.innerHTML = '';
      if (!answered) {
        const submitBtn = document.createElement('button');
        submitBtn.id = 'btn-submit';
        submitBtn.className = 'exercise-option';
        submitBtn.style.background = '#0487D2';
        submitBtn.style.color = 'white';
        submitBtn.style.borderColor = '#0487D2';
        submitBtn.style.justifyContent = 'center';
        submitBtn.appendChild(createIconEl(CheckCircle2, { size: 16 }));
        submitBtn.appendChild(document.createTextNode(' Vérifier'));
        btnGroup.appendChild(submitBtn);

        submitBtn.addEventListener('click', function() {
          const selected = optionsContainer.querySelector('input[name="answer"]:checked');
          if (!selected) return;
          answered = true;
          const selectedValue = parseInt(selected.value, 10);

          const labels = optionsContainer.querySelectorAll('.exercise-option');
          labels.forEach(function(lbl, idx) {
            const inp = lbl.querySelector('input');
            inp.disabled = true;
            if (idx === ex.correct) {
              lbl.style.background = 'rgba(111, 137, 48, 0.1)';
              lbl.style.borderColor = 'rgba(111, 137, 48, 0.3)';
            } else if (idx === selectedValue && idx !== ex.correct) {
              lbl.style.background = 'rgba(255, 107, 107, 0.1)';
              lbl.style.borderColor = 'rgba(255, 107, 107, 0.3)';
            }
          });

          feedback.className = 'exercise-feedback';
          if (selectedValue === ex.correct) {
            score++;
            feedback.classList.add('exercise-feedback--correct');
            feedback.textContent = '✅ Correct ! ' + ex.explanation;
          } else {
            feedback.classList.add('exercise-feedback--wrong');
            feedback.textContent = '❌ Incorrect. ' + ex.explanation;
          }
          feedback.style.display = 'block';

          const submitBtn2 = btnGroup.querySelector('#btn-submit');
          if (submitBtn2) submitBtn2.style.display = 'none';

          const nextBtn = document.createElement('button');
          nextBtn.id = 'btn-next';
          nextBtn.className = 'exercise-option';
          nextBtn.style.background = '#0487D2';
          nextBtn.style.color = 'white';
          nextBtn.style.borderColor = '#0487D2';
          nextBtn.style.justifyContent = 'center';
          nextBtn.style.width = '100%';
          nextBtn.appendChild(createIconEl(RefreshCw, { size: 16 }));
          nextBtn.appendChild(document.createTextNode(currentIndex < filteredExercises.length - 1 ? ' Suivant' : ' Terminer'));
          btnGroup.appendChild(nextBtn);

          nextBtn.addEventListener('click', function() {
            if (currentIndex < filteredExercises.length - 1) {
              currentIndex++;
              answered = false;
              renderExercise();
            } else {
              showResults();
            }
          });
        });
      } else {
        const nextBtn = document.createElement('button');
        nextBtn.id = 'btn-next';
        nextBtn.className = 'exercise-option';
        nextBtn.style.background = '#0487D2';
        nextBtn.style.color = 'white';
        nextBtn.style.borderColor = '#0487D2';
        nextBtn.style.justifyContent = 'center';
        nextBtn.style.width = '100%';
        nextBtn.appendChild(createIconEl(RefreshCw, { size: 16 }));
        nextBtn.appendChild(document.createTextNode(currentIndex < filteredExercises.length - 1 ? ' Suivant' : ' Terminer'));
        btnGroup.appendChild(nextBtn);

        nextBtn.addEventListener('click', function() {
          if (currentIndex < filteredExercises.length - 1) {
            currentIndex++;
            answered = false;
            renderExercise();
          } else {
            showResults();
          }
        });
      }
    }

    updateButtons();

    optionsContainer.addEventListener('change', function() {
      // Le bouton Vérifier est toujours présent
    });
  }

  function showResults() {
    section.innerHTML = '';

    const container = document.createElement('div');
    container.className = 'exercise-page';
    section.appendChild(container);

    const header = document.createElement('div');
    header.className = 'exercise-header';
    container.appendChild(header);

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'back-btn back-btn--glass';
    backBtn.id = 'btn-back';
    backBtn.appendChild(createIconEl(ArrowLeft, { size: 17 }));
    backBtn.appendChild(document.createTextNode(' Retour'));
    backBtn.addEventListener('click', () => {
      onNavigate('exercises');
    });
    header.appendChild(backBtn);

    const h1 = document.createElement('h1');
    h1.textContent = 'Exercices terminés !';
    header.appendChild(h1);

    const p = document.createElement('p');
    p.textContent = 'Tu as obtenu ' + score + ' / ' + filteredExercises.length + '.';
    header.appendChild(p);

    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.style.textAlign = 'center';
    container.appendChild(card);

    const emoji = document.createElement('div');
    emoji.style.fontSize = '48px';
    emoji.style.marginBottom = '16px';
    emoji.textContent = (score / filteredExercises.length >= 0.7) ? '🎉' : '💪';
    card.appendChild(emoji);

    const h2 = document.createElement('h2');
    h2.style.color = '#08060d';
    h2.style.margin = '0 0 8px 0';
    h2.textContent = 'Bravo, ' + (profile.userName || 'Apprenant') + ' !';
    card.appendChild(h2);

    const p2 = document.createElement('p');
    p2.style.color = '#64748B';
    p2.textContent = 'Tu as maîtrisé ' + score + ' temps sur ' + filteredExercises.length + '.';
    card.appendChild(p2);

    const btnGroup = document.createElement('div');
    btnGroup.style.marginTop = '20px';
    card.appendChild(btnGroup);

    const retryBtn = document.createElement('button');
    retryBtn.id = 'btn-retry';
    retryBtn.className = 'exercise-option';
    retryBtn.style.background = '#0487D2';
    retryBtn.style.color = 'white';
    retryBtn.style.borderColor = '#0487D2';
    retryBtn.style.justifyContent = 'center';
    retryBtn.style.width = '100%';
    retryBtn.appendChild(createIconEl(RefreshCw, { size: 16 }));
    retryBtn.appendChild(document.createTextNode(' Recommencer'));
    btnGroup.appendChild(retryBtn);

    retryBtn.addEventListener('click', function() {
      currentIndex = 0;
      score = 0;
      answered = false;
      renderExercise();
    });

    backBtn.addEventListener('click', () => {
      onNavigate('exercises');
    });
  }

  renderExercise();
  return section;
}
