/**
 * Contenu pédagogique détaillé pour tous les modules de l'application.
 * Source : rong-chang.com
 * Ce fichier est la source de vérité pour le contenu des modules Speaking, Reading et Extras.
 */

export const coursesContent = {
  version: "1.0.0",
  source: "rong-chang.com",

  // ============================================================
  // BEGINNERS - Speaking & Dictation
  // ============================================================
  beginners_speaking: {
    "speak-kindergarten": {
      id: "speak-kindergarten",
      title: "Speak Kindergarten English",
      desc: "Conversations simples pour les tout-petits",
      source: "https://www.rong-chang.com/kindergarten/",
      type: "speaking",
      level: "beginners",
      audio: true,
      wordCount: "~30 mots",
      content: {
        dialogue: [
          { speaker: "A", text: "Hello! What is your name?" },
          { speaker: "B", text: "My name is Tom." },
          { speaker: "A", text: "Nice to meet you, Tom." },
          { speaker: "B", text: "Nice to meet you too!" }
        ],
        vocabulary: ["hello", "name", "nice", "meet", "you"],
        translation: "Bonjour ! Comment t'appelles-tu ? / Je m'appelle Tom. / Enchanté de te rencontrer, Tom. / Enchanté de te rencontrer aussi !"
      }
    },
    "speaking-is-easy": {
      id: "speaking-is-easy",
      title: "Speaking Is Easy",
      desc: "Écoute et pratique orale par thème",
      source: "https://www.rong-chang.com/easyspeak/",
      type: "speaking",
      level: "beginners",
      audio: true,
      wordCount: "~50 mots",
      content: {
        dialogue: [
          { speaker: "A", text: "How are you today?" },
          { speaker: "B", text: "I am fine, thank you." },
          { speaker: "A", text: "What do you do every day?" },
          { speaker: "B", text: "I wake up at 7 o'clock." }
        ],
        vocabulary: ["today", "fine", "thank you", "every day", "wake up"],
        translation: "Comment vas-tu aujourd'hui ? / Je vais bien, merci. / Que fais-tu chaque jour ? / Je me réveille à 7 heures."
      }
    },
    "easy-conversations": {
      id: "easy-conversations",
      title: "Easy Conversations",
      desc: "Dialogues courts du quotidien",
      source: "https://www.rong-chang.com/easy-conversations/",
      type: "conversation",
      level: "beginners",
      audio: true,
      wordCount: "~60 mots",
      content: {
        dialogue: [
          { speaker: "A", text: "Where do you live?" },
          { speaker: "B", text: "I live in Paris." },
          { speaker: "A", text: "Is Paris a big city?" },
          { speaker: "B", text: "Yes, it is very big." }
        ],
        vocabulary: ["where", "live", "city", "big", "yes"],
        translation: "Où habites-tu ? / J'habite à Paris. / Est-ce que Paris est une grande ville ? / Oui, elle est très grande."
      }
    },
    "beginners-dictation": {
      id: "beginners-dictation",
      title: "Beginners' Dictation",
      desc: "Exercices de dictée progressifs",
      source: "https://www.rong-chang.com/beginners-dictation/",
      type: "dictation",
      level: "beginners",
      audio: true,
      wordCount: "~100 mots",
      content: {
        text: "The cat is on the mat. The dog is under the table. The bird is in the cage.",
        vocabulary: ["cat", "dog", "bird", "mat", "table", "cage"],
        translation: "Le chat est sur le tapis. Le chien est sous la table. L'oiseau est dans la cage."
      }
    }
  },

  // ============================================================
  // BEGINNERS - Reading & Stories
  // ============================================================
  beginners_reading: {
    "reading-children-1": {
      id: "reading-children-1",
      title: "Start Reading for Children (I)",
      desc: "Simple present tense, 50 words per passage",
      source: "https://www.rong-chang.com/kidsenglish/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "50 mots",
      content: {
        text: "Tom is a little boy. He is five years old. He lives in a small house with his mom and dad. Tom likes to play with his red ball every day after school.",
        vocabulary: ["boy", "house", "mom", "dad", "play", "ball"],
        translation: "Tom est un petit garçon. Il a cinq ans. Il vit dans une petite maison avec sa maman et son papa. Tom aime jouer avec sa balle rouge tous les jours après l'école."
      }
    },
    "reading-children-2": {
      id: "reading-children-2",
      title: "Start Reading for Children (II)",
      desc: "Simple present tense, 50 words per passage",
      source: "https://www.rong-chang.com/kidsenglish2/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "50 mots",
      content: {
        text: "Lucy has a cat. The cat is white and fluffy. Lucy feeds the cat every morning. She loves her cat very much.",
        vocabulary: ["cat", "white", "fluffy", "feeds", "morning", "loves"],
        translation: "Lucy a un chat. Le chat est blanc et duveteux. Lucy nourrit le chat chaque matin. Elle aime beaucoup son chat."
      }
    },
    "reading-children-3": {
      id: "reading-children-3",
      title: "Start Reading for Children (III)",
      desc: "100 short essays to improve children's reading",
      source: "https://www.rong-chang.com/kidsenglish3/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "100 mots",
      content: {
        text: "Ben goes to the park. He sees ducks in the pond. He throws bread to the ducks. The ducks swim quickly to get the bread. Ben is happy.",
        vocabulary: ["park", "ducks", "pond", "bread", "swim", "happy"],
        translation: "Ben va au parc. Il voit des canards dans l'étang. Il jette du pain aux canards. Les canards nagent vite pour avoir du pain. Ben est heureux."
      }
    },
    "english-children-1": {
      id: "english-children-1",
      title: "English for Children (I)",
      desc: "Simple present tense, + audio & exercises",
      source: "https://www.rong-chang.com/easykids/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "60 mots",
      content: {
        text: "Ann has a dog. The dog is big and brown. Ann walks the dog every evening. They walk around the block together.",
        vocabulary: ["dog", "big", "brown", "walks", "evening", "block"],
        translation: "Ann a un chien. Le chien est grand et brun. Ann promène le chien chaque soir. Ils font le tour du pâté de maisons ensemble."
      }
    },
    "english-children-2": {
      id: "english-children-2",
      title: "English for Children (II)",
      desc: "125 short stories + audio & exercises",
      source: "https://www.rong-chang.com/children/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "80 mots",
      content: {
        text: "Sam has a bike. The bike is blue. Sam rides his bike to school every day. He wears a helmet when he rides.",
        vocabulary: ["bike", "blue", "rides", "school", "helmet"],
        translation: "Sam a un vélo. Le vélo est bleu. Sam fait du vélo pour aller à l'école chaque jour. Il porte un casque quand il fait du vélo."
      }
    },
    "english-level-1": {
      id: "english-level-1",
      title: "English Level 1",
      desc: "Simple present tense, 50-word passages written for beginners",
      source: "https://www.rong-chang.com/begin1/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "50 mots",
      content: {
        text: "He wakes up. He sees the sun rise. He brushes his teeth. His teeth are white. He puts on his clothes. His shirt is blue. His shoes are yellow. His pants are brown.",
        vocabulary: ["wakes", "sun", "teeth", "white", "clothes", "shirt", "shoes", "pants"],
        translation: "Il se réveille. Il voit le soleil se lever. Il se brosse les dents. Ses dents sont blanches. Il met ses vêtements. Sa chemise est bleue. Ses chaussures sont jaunes. Son pantalon est marron."
      }
    },
    "english-level-2": {
      id: "english-level-2",
      title: "English Level 2",
      desc: "Short essays for English beginners + audio & exercises",
      source: "https://www.rong-chang.com/begin2/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "80 mots",
      content: {
        text: "Today is the first day of school. She is nervous. She puts on her new clothes. She eats breakfast. Her mom drives her to school. She meets her teacher. She makes new friends.",
        vocabulary: ["school", "nervous", "clothes", "breakfast", "mom", "teacher", "friends"],
        translation: "Aujourd'hui est le premier jour d'école. Elle est nerveuse. Elle met ses nouveaux vêtements. Elle prend le petit-déjeuner. Sa mère l'emmène à l'école. Elle rencontre sa professeure. Elle se fait de nouveaux amis."
      }
    },
    "english-level-3": {
      id: "english-level-3",
      title: "English Level 3",
      desc: "More short essays for English beginners",
      source: "https://www.rong-chang.com/begin3/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "100 mots",
      content: {
        text: "There is water on the floor. He gets a mop. He mops the floor. The floor is dry now. He is happy. He goes to watch TV.",
        vocabulary: ["water", "floor", "mop", "dry", "happy", "watch", "TV"],
        translation: "Il y a de l'eau par terre. Il prend une serpillière. Il passe la serpillière. Le sol est sec maintenant. Il est content. Il va regarder la télévision."
      }
    },
    "english-level-4": {
      id: "english-level-4",
      title: "English Level 4",
      desc: "More short essays for English beginners",
      source: "https://www.rong-chang.com/begin4/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "120 mots",
      content: {
        text: "She is babysitting. The baby is crying. She gives the baby a toy. The baby stops crying. She plays with the baby. The parents come home. They pay her.",
        vocabulary: ["babysitting", "baby", "crying", "toy", "stops", "plays", "parents", "pay"],
        translation: "Elle fait du baby-sitting. Le bébé pleure. Elle donne un jouet au bébé. Le bébé arrête de pleurer. Elle joue avec le bébé. Les parents rentrent. Ils la paient."
      }
    },
    "english-level-5": {
      id: "english-level-5",
      title: "English Level 5",
      desc: "100 essays for beginners to transition to intermediate level",
      source: "https://www.rong-chang.com/begin5/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "150 mots",
      content: {
        text: "He goes to the doctor. The doctor looks at his throat. The doctor gives him medicine. He takes the medicine. He feels better soon.",
        vocabulary: ["doctor", "throat", "medicine", "takes", "feels", "better", "soon"],
        translation: "Il va chez le docteur. Le docteur regarde sa gorge. Le docteur lui donne des médicaments. Il prend les médicaments. Il se sent mieux bientôt."
      }
    },
    "english-level-6": {
      id: "english-level-6",
      title: "English Level 6",
      desc: "100 essays for intermediate learners to improve English",
      source: "https://www.rong-chang.com/begin6/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "200 mots",
      content: {
        text: "She goes to the library. She borrows three books. She reads the books at home. She returns the books next week.",
        vocabulary: ["library", "borrows", "books", "reads", "home", "returns", "next week"],
        translation: "Elle va à la bibliothèque. Elle emprunte trois livres. Elle lit les livres à la maison. Elle rend les livres la semaine prochaine."
      }
    },
    "graded-reading-1": {
      id: "graded-reading-1",
      title: "Graded Reading 1",
      desc: "100 easy short stories for beginners",
      source: "https://www.rong-chang.com/gradedread1/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "100 mots",
      content: {
        text: "John has a red car. He drives to work every day. He listens to music in the car. He likes classical music very much.",
        vocabulary: ["car", "drives", "work", "music", "classical"],
        translation: "John a une voiture rouge. Il conduit pour aller travailler chaque jour. Il écoute de la musique dans la voiture. Il aime beaucoup la musique classique."
      }
    },
    "graded-reading-2": {
      id: "graded-reading-2",
      title: "Graded Reading 2",
      desc: "New short stories for beginners",
      source: "https://www.rong-chang.com/gradedread2/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "100 mots",
      content: {
        text: "Mary bakes a cake. She puts flour, sugar, and eggs in a bowl. She mixes everything. She puts the cake in the oven.",
        vocabulary: ["bakes", "cake", "flour", "sugar", "eggs", "bowl", "mixes", "oven"],
        translation: "Mary fait un gâteau. Elle met de la farine, du sucre et des œufs dans un bol. Elle mélange tout. Elle met le gâteau dans le four."
      }
    },
    "graded-reading-3": {
      id: "graded-reading-3",
      title: "Graded Reading 3",
      desc: "New short stories for low intermediate learners",
      source: "https://www.rong-chang.com/gradedread3/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "120 mots",
      content: {
        text: "Bob goes to the beach. He swims in the ocean. He builds a sandcastle. He eats an ice cream cone. He is happy.",
        vocabulary: ["beach", "swims", "ocean", "sandcastle", "ice cream", "happy"],
        translation: "Bob va à la plage. Il nage dans l'océan. Il construit un château de sable. Il mange une glace. Il est heureux."
      }
    },
    "super-easy-reading-1": {
      id: "super-easy-reading-1",
      title: "ESL Super Easy Reading (I)",
      desc: "Simple present tense, + audio & exercises",
      source: "https://www.rong-chang.com/nnse/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "40 mots",
      content: {
        text: "I have a pen. I write with the pen. The pen is blue. I like my pen.",
        vocabulary: ["pen", "write", "blue", "like"],
        translation: "J'ai un stylo. J'écris avec le stylo. Le stylo est bleu. J'aime mon stylo."
      }
    },
    "super-easy-reading-2": {
      id: "super-easy-reading-2",
      title: "ESL Super Easy Reading (II)",
      desc: "51 essays (100 words each), easy to understand",
      source: "https://www.rong-chang.com/nnse2/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "100 mots",
      content: {
        text: "The sun is hot. I drink water. I sit in the shade. I feel cool now. Summer is here.",
        vocabulary: ["sun", "hot", "water", "shade", "cool", "summer"],
        translation: "Le soleil est chaud. Je bois de l'eau. Je m'assois à l'ombre. Je me sens frais maintenant. L'été est là."
      }
    },
    "easy-reading-1": {
      id: "easy-reading-1",
      title: "ESL Easy Reading (I)",
      desc: "200 short stories + audio & exercises",
      source: "https://www.rong-chang.com/nse/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "150 mots",
      content: {
        text: "Alice has a garden. She plants flowers in the garden. She waters the flowers every morning. The flowers grow tall and pretty.",
        vocabulary: ["garden", "plants", "flowers", "waters", "morning", "grow", "pretty"],
        translation: "Alice a un jardin. Elle plante des fleurs dans le jardin. Elle arrose les fleurs chaque matin. Les fleurs poussent hautes et jolies."
      }
    },
    "easy-reading-2": {
      id: "easy-reading-2",
      title: "ESL Easy Reading (II)",
      desc: "200 short stories + audio & exercises",
      source: "https://www.rong-chang.com/ne/",
      type: "reading",
      level: "beginners",
      audio: true,
      wordCount: "150 mots",
      content: {
        text: "Paul has a bike. He rides to the store. He buys milk and bread. He rides home. He puts the food in the fridge.",
        vocabulary: ["bike", "rides", "store", "buys", "milk", "bread", "home", "fridge"],
        translation: "Paul a un vélo. Il fait du vélo pour aller au magasin. Il achète du lait et du pain. Il fait du vélo pour rentrer. Il met la nourriture dans le réfrigérateur."
      }
    }
  },

  // ============================================================
  // BEGINNERS - Grammar & Sentences
  // ============================================================
  beginners_grammar: {
    "easy-grammar-exercises": {
      id: "easy-grammar-exercises",
      title: "Easy Grammar Exercises",
      desc: "27 sets of easy grammar exercises on 9 grammar forms",
      source: "https://www.rong-chang.com/ex/easy_grammar_exercises.htm",
      type: "grammar",
      level: "beginners",
      audio: false,
      wordCount: "27 exercices",
      content: {
        text: "Exercices de grammaire facile sur 9 formes grammaticales : présent simple, présent continu, passé simple, futur simple, etc.",
        vocabulary: ["grammar", "exercises", "present", "past", "future"],
        translation: "Exercices de grammaire facile sur 9 formes grammaticales."
      }
    },
    "scrambled-sentences": {
      id: "scrambled-sentences",
      title: "Scrambled-Sentence Exercises",
      desc: "200 exercises with 1,000 sentences",
      source: "https://www.rong-chang.com/nse/semx/",
      type: "grammar",
      level: "beginners",
      audio: false,
      wordCount: "1000 phrases",
      content: {
        text: "Exercices de remise en ordre de phrases. Remettez les mots dans le bon ordre pour former des phrases correctes.",
        vocabulary: ["scrambled", "sentences", "order", "words"],
        translation: "Exercices de phrases mélangées. Remettez les mots dans l'ordre correct."
      }
    }
  },

  // ============================================================
  // INTERMEDIATE - Speaking & Pronunciation
  // ============================================================
  intermediate_speaking: {
    "speak-english-fast": {
      id: "speak-english-fast",
      title: "Speak English Fast",
      desc: "500 conversations on 26 topics for you to practice speaking",
      source: "https://www.rong-chang.com/speak/",
      type: "speaking",
      level: "intermediate",
      audio: true,
      wordCount: "500 conversations",
      content: {
        dialogue: [
          { speaker: "A", text: "Where are you from?" },
          { speaker: "B", text: "I am from New York." },
          { speaker: "A", text: "Do you like living there?" },
          { speaker: "B", text: "Yes, it is an exciting city." }
        ],
        vocabulary: ["from", "New York", "like", "living", "exciting", "city"],
        translation: "D'où es-tu ? / Je suis de New York. / Est-ce que tu aimes vivre là-bas ? / Oui, c'est une ville passionnante."
      }
    },
    "english-conversations": {
      id: "english-conversations",
      title: "English Conversations",
      desc: "More than 1,500 conversations on 25 topics",
      source: "https://www.rong-chang.com/robot/",
      type: "conversation",
      level: "intermediate",
      audio: true,
      wordCount: "1500 conversations",
      content: {
        dialogue: [
          { speaker: "A", text: "What do you do for a living?" },
          { speaker: "B", text: "I am a teacher." },
          { speaker: "A", text: "What subject do you teach?" },
          { speaker: "B", text: "I teach English to high school students." }
        ],
        vocabulary: ["living", "teacher", "subject", "teach", "high school", "students"],
        translation: "Quel est ton métier ? / Je suis professeur. / Quelle matière enseignes-tu ? / J'enseigne l'anglais aux lycéens."
      }
    },
    "pronunciation-exercises": {
      id: "pronunciation-exercises",
      title: "Pronunciation Exercises",
      desc: "Exercises created by Michael Climo for ESL students",
      source: "https://www.rong-chang.com/pronunciation/",
      type: "pronunciation",
      level: "intermediate",
      audio: true,
      wordCount: "Exercices de prononciation",
      content: {
        text: "Exercices de prononciation anglaise : sons voyelles, consonnes, accents toniques et intonation.",
        vocabulary: ["pronunciation", "vowels", "consonants", "stress", "intonation"],
        translation: "Exercices de prononciation anglaise : voyelles, consonnes, accent tonique et intonation."
      }
    },
    "online-dictation": {
      id: "online-dictation",
      title: "Online Dictation Exercises",
      desc: "100 dictation exercises to practice writing 1,000 sentences",
      source: "https://www.rong-chang.com/mini-novels/dict/",
      type: "dictation",
      level: "intermediate",
      audio: true,
      wordCount: "100 dictées",
      content: {
        text: "Écoutez et écrivez ce que vous entendez. 100 exercices de dictée pour pratiquer l'écriture de 1 000 phrases.",
        vocabulary: ["dictation", "listen", "write", "sentences", "practice"],
        translation: "Écoutez et écrivez ce que vous entendez. 100 exercices de dictée pour pratiquer l'écriture de 1 000 phrases."
      }
    }
  },

  // ============================================================
  // INTERMEDIATE - Reading & Culture
  // ============================================================
  intermediate_reading: {
    "graded-reading-4": {
      id: "graded-reading-4",
      title: "Graded Reading 4",
      desc: "New short stories for low intermediate learners",
      source: "https://www.rong-chang.com/gradedread4/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "100 mots",
      content: {
        text: "The Smith family goes camping. They put up a tent. They make a campfire. They roast marshmallows. They tell stories.",
        vocabulary: ["family", "camping", "tent", "campfire", "marshmallows", "stories"],
        translation: "La famille Smith va camper. Ils montent une tente. Ils font un feu de camp. Ils grillent des guimauves. Ils racontent des histoires."
      }
    },
    "graded-reading-5": {
      id: "graded-reading-5",
      title: "Graded Reading 5 (New Sciences)",
      desc: "100 easy and short essays about new sciences",
      source: "https://www.rong-chang.com/gradedread5/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "120 mots",
      content: {
        text: "Scientists discover new planets. They use powerful telescopes. They learn about stars and galaxies. Space is amazing.",
        vocabulary: ["scientists", "planets", "telescopes", "stars", "galaxies", "space"],
        translation: "Les scientifiques découvrent de nouvelles planètes. Ils utilisent des télescopes puissants. Ils apprennent à connaître les étoiles et les galaxies. L'espace est étonnant."
      }
    },
    "usa-immigrants": {
      id: "usa-immigrants",
      title: "English for USA Immigrants",
      desc: "What immigrants need to know in the USA",
      source: "https://www.rong-chang.com/immigrants/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "150 mots",
      content: {
        text: "New immigrants learn English. They find jobs. They rent apartments. They go to the grocery store. They adapt to American life.",
        vocabulary: ["immigrants", "learn", "jobs", "rent", "apartments", "grocery", "adapt"],
        translation: "Les nouveaux immigrants apprennent l'anglais. Ils trouvent des emplois. Ils louent des appartements. Ils vont à l'épicerie. Ils s'adaptent à la vie américaine."
      }
    },
    "american-culture": {
      id: "american-culture",
      title: "American Culture and Customs",
      desc: "Excellent free ESL online reading materials",
      source: "https://www.rong-chang.com/customs/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "200 mots",
      content: {
        text: "Americans celebrate Thanksgiving in November. They eat turkey. They watch football. They give thanks for family and friends.",
        vocabulary: ["Americans", "Thanksgiving", "November", "turkey", "football", "thanks", "family", "friends"],
        translation: "Les Américains célèbrent Thanksgiving en novembre. Ils mangent de la dinde. Ils regardent le football. Ils remercient pour la famille et les amis."
      }
    },
    "young-couple-usa": {
      id: "young-couple-usa",
      title: "A Young Couple's Life in the USA",
      desc: "A novel written for English learners to enjoy",
      source: "https://www.rong-chang.com/usalife/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "300 mots",
      content: {
        text: "Tom and Lisa are a young couple. They live in a small apartment. Tom works in an office. Lisa works in a hospital. They are happy together.",
        vocabulary: ["couple", "young", "apartment", "office", "hospital", "happy", "together"],
        translation: "Tom et Lisa sont un jeune couple. Ils vivent dans un petit appartement. Tom travaille dans un bureau. Lisa travaille dans un hôpital. Ils sont heureux ensemble."
      }
    },
    "intermediate-learners-1": {
      id: "intermediate-learners-1",
      title: "English for Intermediate Learners (I)",
      desc: "265 short stories + audio & exercises",
      source: "https://www.rong-chang.com/eslread/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "200 mots",
      content: {
        text: "David goes to the gym. He lifts weights. He runs on the treadmill. He feels strong and healthy.",
        vocabulary: ["gym", "lifts", "weights", "treadmill", "strong", "healthy"],
        translation: "David va à la salle de sport. Il soulève des poids. Il court sur le tapis roulant. Il se sent fort et en bonne santé."
      }
    },
    "intermediate-learners-2": {
      id: "intermediate-learners-2",
      title: "English for Intermediate Learners (II)",
      desc: "155 short stories + audio & exercises",
      source: "https://www.rong-chang.com/qa2/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "200 mots",
      content: {
        text: "Emma reads a book. She sits in a comfortable chair. She drinks tea. She reads for one hour.",
        vocabulary: ["reads", "book", "sits", "chair", "comfortable", "tea", "hour"],
        translation: "Emma lit un livre. Elle s'assoit dans un fauteuil confortable. Elle boit du thé. Elle lit pendant une heure."
      }
    },
    "america-is-great": {
      id: "america-is-great",
      title: "America Is Great",
      desc: "100 essays for you to practice and improve reading",
      source: "https://www.rong-chang.com/essays/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "200 mots",
      content: {
        text: "America is a big country. It has many states. People speak English. There are mountains, deserts, and beaches.",
        vocabulary: ["America", "big", "country", "states", "speak", "English", "mountains", "deserts", "beaches"],
        translation: "L'Amérique est un grand pays. Il a beaucoup d'États. Les gens parlent anglais. Il y a des montagnes, des déserts et des plages."
      }
    },
    "this-is-america": {
      id: "this-is-america",
      title: "This Is America",
      desc: "Mini-novels for English learners to learn about American life",
      source: "https://www.rong-chang.com/mini-novels/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "400 mots",
      content: {
        text: "Life in America is different. People drive cars. They live in houses with yards. They celebrate holidays like July 4th.",
        vocabulary: ["life", "America", "different", "drive", "cars", "houses", "yards", "celebrate", "holidays"],
        translation: "La vie en Amérique est différente. Les gens conduisent des voitures. Ils vivent dans des maisons avec des cours. Ils célèbrent des fêtes comme le 4 juillet."
      }
    },
    "100-american-people": {
      id: "100-american-people",
      title: "The 100 American People",
      desc: "Short essays on 100 well-known Americans",
      source: "https://www.rong-chang.com/people/",
      type: "reading",
      level: "intermediate",
      audio: true,
      wordCount: "150 mots",
      content: {
        text: "George Washington was the first president. He led the country. He is on the one dollar bill.",
        vocabulary: ["George Washington", "first", "president", "led", "country", "dollar", "bill"],
        translation: "George Washington fut le premier président. Il a dirigé le pays. Il est sur le billet d'un dollar."
      }
    }
  },

  // ============================================================
  // INTERMEDIATE - Grammar & Writing
  // ============================================================
  intermediate_grammar: {
    "advanced-grammar": {
      id: "advanced-grammar",
      title: "Advanced Grammar Exercises",
      desc: "112 sets of high-quality exercises on 17 grammar forms",
      source: "https://www.rong-chang.com/ex/",
      type: "grammar",
      level: "intermediate",
      audio: false,
      wordCount: "112 exercices",
      content: {
        text: "Exercices de grammaire avancée sur 17 formes : conditionnels, discours rapporté, voix passive, modaux, etc.",
        vocabulary: ["advanced", "grammar", "conditionals", "reported speech", "passive voice", "modals"],
        translation: "Exercices de grammaire avancée sur 17 formes grammaticales."
      }
    },
    "sentence-structure": {
      id: "sentence-structure",
      title: "Sentence Structure Writing Practice",
      desc: "32 sets of exercises on 15 grammar forms",
      source: "https://www.rong-chang.com/writing/",
      type: "grammar",
      level: "intermediate",
      audio: false,
      wordCount: "32 exercices",
      content: {
        text: "Pratique d'écriture de phrases. Apprenez à construire des phrases correctes en anglais.",
        vocabulary: ["sentence", "structure", "writing", "practice", "construct"],
        translation: "Pratique d'écriture de phrases. Apprenez à construire des phrases correctes en anglais."
      }
    }
  },

  // ============================================================
  // EXTRAS
  // ============================================================
  extras: {
    "travel-english": {
      id: "travel-english",
      title: "Travel English",
      desc: "100 sentences you need to use when you travel abroad",
      source: "https://www.rong-chang.com/travel/",
      type: "travel",
      icon: "plane",
      tone: "blue",
      wordCount: "100 phrases",
      content: {
        dialogue: [
          { speaker: "A", text: "Where is the hotel?" },
          { speaker: "B", text: "It is down the street on the right." },
          { speaker: "A", text: "Thank you very much." }
        ],
        vocabulary: ["hotel", "street", "right", "thank you"],
        translation: "Où est l'hôtel ? / Il est dans la rue à droite. / Merci beaucoup."
      }
    },
    "vocabulary-lists": {
      id: "vocabulary-lists",
      title: "Vocabulary Lists",
      desc: "Listes de vocabulaire thématique pour learners de niveau intermédiaire supérieur",
      source: "https://www.rong-chang.com/wordlists/",
      type: "vocabulary",
      icon: "book",
      tone: "emerald",
      wordCount: "Listes thématiques",
      content: {
        text: "Listes de vocabulaire classées par thème : famille, nourriture, voyage, travail, santé, éducation.",
        vocabulary: ["family", "food", "travel", "work", "health", "education"],
        translation: "Listes de vocabulaire par thème : famille, nourriture, voyage, travail, santé, éducation."
      }
    },
    "proverbs": {
      id: "proverbs",
      title: "Proverbs",
      desc: "Proverbes anglais courants expliqués",
      source: "https://www.rong-chang.com/proverbs/",
      type: "proverbs",
      icon: "sparkles",
      tone: "amber",
      wordCount: "Proverbes classés",
      content: {
        text: "Proverbes anglais avec explications et exemples : 'Where there is a will, there is a way.'",
        vocabulary: ["proverbs", "english", "explanations", "examples"],
        translation: "Proverbes anglais avec explications et exemples : 'Où il y a une volonté, il y a un chemin.'"
      }
    },
    "proper-nouns": {
      id: "proper-nouns",
      title: "Pronunciation of Proper Nouns",
      desc: "Noms de personnes, villes et fruits",
      source: "https://www.rong-chang.com/namesdict/",
      type: "pronunciation",
      icon: "mic",
      tone: "violet",
      wordCount: "Noms propres",
      content: {
        text: "Prononciation des noms propres anglais : villes, personnes, fruits et marques célèbres.",
        vocabulary: ["pronunciation", "proper nouns", "cities", "people", "fruits"],
        translation: "Prononciation des noms propres anglais : villes, personnes, fruits et marques célèbres."
      }
    },
    "american-songs": {
      id: "american-songs",
      title: "American Songs",
      desc: "Chansons américaines célèbres de l'histoire américaine",
      source: "https://www.rong-chang.com/americansongs/",
      type: "songs",
      icon: "music",
      tone: "coral",
      wordCount: "Chansons américaines",
      content: {
        text: "Chansons américaines traditionnelles avec paroles et explications culturelles.",
        vocabulary: ["american", "songs", "traditional", "lyrics", "culture"],
        translation: "Chansons américaines traditionnelles avec paroles et explications culturelles."
      }
    }
  }
};

/**
 * Récupère le contenu d'un module par son ID et son niveau/catégorie.
 * Retourne null si non trouvé.
 */
export function getModuleContent(levelId, categoryId, moduleId) {
  const key = levelId + "_" + categoryId;
  if (coursesContent[key]) {
    return coursesContent[key][moduleId] || null;
  }
  return null;
}

/**
 * Récupère le contenu d'un extra par son ID.
 */
export function getExtraContent(moduleId) {
  return coursesContent.extras[moduleId] || null;
}

/**
 * Génère un contenu de fallback par défaut pour un module manquant.
 * Évite d'afficher "Module non disponible".
 */
export function getFallbackContent(moduleId, levelId, categoryId) {
  const fallback = {
    id: moduleId,
    title: moduleId.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    desc: "Contenu pédagogique disponible prochainement.",
    source: "https://www.rong-chang.com/",
    type: "reading",
    level: levelId || "beginners",
    audio: false,
    wordCount: "Contenu à venir",
    content: {
      text: "Ce module est en cours de préparation. Le contenu détaillé sera ajouté très bientôt.",
      vocabulary: [],
      translation: "Ce module est en cours de préparation. Le contenu détaillé sera ajouté très bientôt."
    }
  };
  return fallback;
}
