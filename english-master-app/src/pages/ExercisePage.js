import { ArrowLeft, CheckCircle2, XCircle, RefreshCw } from 'lucide';
import { createIcon } from '../utils/icons.js';
import content from '../data/content.json';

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
  }
];

export function renderExercisePage(onNavigate, profile) {
  const section = document.createElement('section');
  section.className = 'page page--exercises';

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function renderExercise() {
    const ex = EXERCISES[currentIndex];
    const progress = Math.round(((currentIndex + 1) / EXERCISES.length) * 100);

    section.innerHTML = `
      <div class="exercise-page">
        <div class="exercise-header">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
            <button class="back-btn back-btn--glass" id="btn-back">
              ${createIcon(ArrowLeft, { size: 17 }).outerHTML} Retour
            </button>
            <span style="font-size: 13px; color: #94A3B8; font-weight: 500;">Exercice ${currentIndex + 1} / ${EXERCISES.length}</span>
          </div>
          <h1>Exercices — 12 Temps</h1>
          <p>Choisis la bonne réponse pour compléter la phrase.</p>
        </div>

        <div style="background: rgba(4, 135, 210, 0.05); border: 1px solid rgba(4, 135, 210, 0.1); border-radius: 10px; padding: 14px; margin-bottom: 24px; font-size: 13px; color: #64748B;">
          Progression : ${currentIndex + 1} / ${EXERCISES.length} · Score : ${score} / ${EXERCISES.length}
        </div>

        <div class="exercise-card">
          <p class="exercise-question">${currentIndex + 1}. ${ex.question}</p>
          <div class="exercise-options" id="options-container">
            ${ex.options.map((opt, i) => `
              <label class="exercise-option">
                <input type="radio" name="answer" value="${i}" />
                ${opt}
              </label>
            `).join('')}
          </div>
          <div class="exercise-feedback" id="feedback"></div>
          <div style="margin-top: 20px; display: flex; gap: 10px;">
            ${answered ? `
              <button class="exercise-option" id="btn-next" style="background: #0487D2; color: white; border-color: #0487D2; justify-content: center;">
                ${currentIndex < EXERCISES.length - 1 ? 'Suivant' : 'Terminer'}
                ${createIcon(RefreshCw, { size: 16 }).outerHTML}
              </button>
            ` : `
              <button class="exercise-option" id="btn-submit" style="background: #0487D2; color: white; border-color: #0487D2; justify-content: center;">
                Vérifier ${createIcon(CheckCircle2, { size: 16 }).outerHTML}
              </button>
            `}
          </div>
        </div>
      </div>
    `;

    setupEventListeners(ex);
  }

  function setupEventListeners(ex) {
    const backBtn = section.querySelector('#btn-back');
    backBtn.addEventListener('click', () => {
      onNavigate('exercises');
    });

    if (!answered) {
      const submitBtn = section.querySelector('#btn-submit');
      submitBtn.addEventListener('click', () => {
        const selected = section.querySelector('input[name="answer"]:checked');
        if (!selected) return;

        const selectedValue = parseInt(selected.value);
        answered = true;

        const options = section.querySelectorAll('.exercise-option');
        const feedback = section.querySelector('#feedback');

        options.forEach((opt, i) => {
          const input = opt.querySelector('input');
          input.disabled = true;
          if (i === ex.correct) {
            opt.style.background = 'rgba(111, 137, 48, 0.1)';
            opt.style.borderColor = 'rgba(111, 137, 48, 0.3)';
          } else if (i === selectedValue && i !== ex.correct) {
            opt.style.background = 'rgba(255, 107, 107, 0.1)';
            opt.style.borderColor = 'rgba(255, 107, 107, 0.3)';
          }
        });

        if (selectedValue === ex.correct) {
          score++;
          feedback.className = 'exercise-feedback exercise-feedback--correct';
          feedback.textContent = `✅ Correct ! ${ex.explanation}`;
        } else {
          feedback.className = 'exercise-feedback exercise-feedback--wrong';
          feedback.textContent = `❌ Incorrect. ${ex.explanation}`;
        }
        feedback.style.display = 'block';

        const submitBtn = section.querySelector('#btn-submit');
        submitBtn.style.display = 'none';

        const nextBtn = document.createElement('button');
        nextBtn.id = 'btn-next';
        nextBtn.className = 'exercise-option';
        nextBtn.style.background = '#0487D2';
        nextBtn.style.color = 'white';
        nextBtn.style.borderColor = '#0487D2';
        nextBtn.style.justifyContent = 'center';
        nextBtn.textContent = currentIndex < EXERCISES.length - 1 ? 'Suivant' : 'Terminer';
        nextBtn.appendChild(createIcon(RefreshCw, { size: 16 }));
        submitBtn.parentNode.appendChild(nextBtn);

        nextBtn.addEventListener('click', () => {
          if (currentIndex < EXERCISES.length - 1) {
            currentIndex++;
            answered = false;
            renderExercise();
          } else {
            showResults();
          }
        });
      });
    }
  }

  function showResults() {
    const percent = Math.round((score / EXERCISES.length) * 100);
    section.innerHTML = `
      <div class="exercise-page">
        <div class="exercise-header">
          <button class="back-btn back-btn--glass" id="btn-back">
            ${createIcon(ArrowLeft, { size: 17 }).outerHTML} Retour
          </button>
          <h1>Exercices terminés !</h1>
          <p>Tu as obtenu ${score} / ${EXERCISES.length} (${percent}%).</p>
        </div>

        <div class="exercise-card" style="text-align: center;">
          <div style="font-size: 48px; margin-bottom: 16px;">${percent >= 70 ? '🎉' : '💪'}</div>
          <h2 style="color: var(--text-h); margin: 0 0 8px 0;">Bravo, ${profile.userName || 'Apprenant'} !</h2>
          <p style="color: #64748B;">Tu as maîtrisé ${score} temps sur ${EXERCISES.length}.</p>
          <div style="margin-top: 20px;">
            <button class="exercise-option" id="btn-retry" style="background: #0487D2; color: white; border-color: #0487D2; justify-content: center; width: 100%;">
              Recommencer ${createIcon(RefreshCw, { size: 16 }).outerHTML}
            </button>
          </div>
        </div>
      </div>
    `;

    section.querySelector('#btn-back').addEventListener('click', () => {
      onNavigate('exercises');
    });
    section.querySelector('#btn-retry').addEventListener('click', () => {
      currentIndex = 0;
      score = 0;
      answered = false;
      renderExercise();
    });
  }

  renderExercise();
  return section;
}
