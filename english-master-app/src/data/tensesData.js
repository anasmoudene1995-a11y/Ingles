/**
 * Données des 12 temps anglais - Source : rong-chang.com
 */
export const tensesData = {
  groups: [
    {
      id: "present",
      label: "PRÉSENT",
      englishLabel: "Present",
      color: "#0487D2"
    },
    {
      id: "past",
      label: "PASSÉ",
      englishLabel: "Past",
      color: "#62B3E3"
    },
    {
      id: "future",
      label: "FUTUR",
      englishLabel: "Future",
      color: "#FFDF37"
    }
  ],
  tenses: [
    { id: "present-simple", group: "present", name: "Present Simple", frName: "Présent simple", formula: "Sujet + verbe base", summary: "Habitudes, vérités générales, faits permanents.", example: "She wakes up at 7 every day." },
    { id: "present-continuous", group: "present", name: "Present Continuous", frName: "Présent continu", formula: "Sujet + be + verbe-ing", summary: "Action en cours maintenant.", example: "He is eating breakfast." },
    { id: "present-perfect", group: "present", name: "Present Perfect", frName: "Passé composé", formula: "Sujet + have/has + participe passé", summary: "Action passée avec lien au présent.", example: "They have visited Paris." },
    { id: "present-perfect-continuous", group: "present", name: "Present Perfect Continuous", frName: "Passé composé continu", formula: "Sujet + have/has + been + verbe-ing", summary: "Action commencée dans le passé et toujours en cours.", example: "I have been waiting for 30 minutes." },
    { id: "past-simple", group: "past", name: "Past Simple", frName: "Prétérit", formula: "Sujet + verbe passé", summary: "Action terminée dans le passé.", example: "She went to school yesterday." },
    { id: "past-continuous", group: "past", name: "Past Continuous", frName: "Passé continu", formula: "Sujet + was/were + verbe-ing", summary: "Action en cours à un moment précis du passé.", example: "They were playing football." },
    { id: "past-perfect", group: "past", name: "Past Perfect", frName: "Plus-que-parfait", formula: "Sujet + had + participe passé", summary: "Action terminée avant une autre action passée.", example: "He had left before I arrived." },
    { id: "past-perfect-continuous", group: "past", name: "Past Perfect Continuous", frName: "Plus-que-parfait continu", formula: "Sujet + had + been + verbe-ing", summary: "Action en cours avant une autre action passée.", example: "She had been working there for years." },
    { id: "future-simple", group: "future", name: "Future Simple", frName: "Futur simple", formula: "Sujet + will + verbe base", summary: "Prédiction, décision spontanée, promesse.", example: "It will rain tomorrow." },
    { id: "future-continuous", group: "future", name: "Future Continuous", frName: "Futur continu", formula: "Sujet + will be + verbe-ing", summary: "Action en cours à un moment précis du futur.", example: "They will be traveling at 8 PM." },
    { id: "future-perfect", group: "future", name: "Future Perfect", frName: "Futur antérieur", formula: "Sujet + will have + participe passé", summary: "Action terminée avant un moment futur.", example: "I will have finished by 5 PM." },
    { id: "future-perfect-continuous", group: "future", name: "Future Perfect Continuous", frName: "Futur antérieur continu", formula: "Sujet + will have been + verbe-ing", summary: "Durée d'une action jusqu'à un moment futur.", example: "She will have been studying for 3 hours." }
  ]
};
