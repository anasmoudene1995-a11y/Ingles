/**
 * Données des exercices interactifs - Source : rong-chang.com
 */
export const exercisesData = {
  version: 1,
  categories: [
    { id: "fill-blank", label: "Textes à trous" },
    { id: "transform", label: "Transformations" },
    { id: "scramble", label: "Phrases mélangées" },
    { id: "error-hunt", label: "Chasse à l'erreur" },
    { id: "dictation", label: "Audio & Dictée" }
  ],
  items: [
    {
      id: "ex-present-simple-1",
      category: "fill-blank",
      question: "She ______ (wake up) at 7 every day.",
      options: ["wake up", "wakes up", "waking up", "woke up"],
      correct: 1,
      explanation: "Avec la 3e personne du singulier (she), on ajoute -s au verbe au présent simple."
    },
    {
      id: "ex-present-continuous-1",
      category: "fill-blank",
      question: "Look! The children ______ (play) in the garden.",
      options: ["play", "plays", "are playing", "played"],
      correct: 2,
      explanation: "L'action se passe maintenant → présent continu (be + verbe-ing)."
    },
    {
      id: "ex-present-perfect-1",
      category: "fill-blank",
      question: "I ______ (never / be) to London.",
      options: ["have never been", "has never been", "was never", "will never be"],
      correct: 0,
      explanation: "Présent perfect = have/has + participe passé (been)."
    },
    {
      id: "ex-past-simple-1",
      category: "fill-blank",
      question: "They ______ (go) to school yesterday.",
      options: ["go", "goes", "went", "going"],
      correct: 2,
      explanation: "Hier → passé simple. Went est le passé de go."
    },
    {
      id: "ex-future-simple-1",
      category: "fill-blank",
      question: "It ______ (rain) tomorrow.",
      options: ["rains", "is raining", "will rain", "rained"],
      correct: 2,
      explanation: "Prédiction météo → will + verbe base."
    },
    {
      id: "ex-scramble-1",
      category: "scramble",
      question: "Remettez dans l'ordre : morning / up / wakes / He / every / day / at / 7",
      options: ["He wakes up every day at 7.", "He at 7 every day wakes up.", "Every day at 7 He wakes up."],
      correct: 0,
      explanation: "Ordre correct : Sujet + verbe + complément + heure."
    },
    {
      id: "ex-dictation-1",
      category: "dictation",
      question: "Écrivez ce que vous entendez : 'The cat is on the mat.'",
      options: ["The cat is on the mat.", "The cat is in the mat.", "The dog is on the mat."],
      correct: 0,
      explanation: "Phrase correcte : The cat is on the mat."
    }
  ]
};
