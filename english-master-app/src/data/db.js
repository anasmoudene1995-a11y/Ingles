/**
 * Base de données locale pour l'application Ingés.
 * Utilise IndexedDB sur le web et peut être adaptée pour SQLite via Capacitor sur Android.
 * Stocke : progression utilisateur, leçons terminées, points, série quotidienne.
 */

const DB_NAME = 'inges_db';
const DB_VERSION = 1;

let dbInstance = null;

/**
 * Initialise la base de données IndexedDB.
 */
export function initDB() {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Magasin des dialogues terminés
      if (!db.objectStoreNames.contains('completedDialogues')) {
        const store = db.createObjectStore('completedDialogues', { keyPath: 'id' });
        store.createIndex('dialogueId', 'dialogueId', { unique: false });
        store.createIndex('completedAt', 'completedAt', { unique: false });
      }

      // Magasin des temps maîtrisés
      if (!db.objectStoreNames.contains('masteredTenses')) {
        const store = db.createObjectStore('masteredTenses', { keyPath: 'id' });
        store.createIndex('tenseId', 'tenseId', { unique: false });
        store.createIndex('masteredAt', 'masteredAt', { unique: false });
      }

      // Magasin des exercices réussis
      if (!db.objectStoreNames.contains('completedExercises')) {
        const store = db.createObjectStore('completedExercises', { keyPath: 'id' });
        store.createIndex('exerciseId', 'exerciseId', { unique: false });
        store.createIndex('score', 'score', { unique: false });
        store.createIndex('completedAt', 'completedAt', { unique: false });
      }

      // Magasin du profil utilisateur
      if (!db.objectStoreNames.contains('userProfile')) {
        db.createObjectStore('userProfile', { keyPath: 'id' });
      }

      // Magasin des points quotidiens (streak)
      if (!db.objectStoreNames.contains('dailyPoints')) {
        const store = db.createObjectStore('dailyPoints', { keyPath: 'date' });
        store.createIndex('points', 'points', { unique: false });
      }
    };

    request.onsuccess = (event) => {
      dbInstance = event.target.result;
      resolve(dbInstance);
    };

    request.onerror = (event) => {
      reject(new Error('Échec de l\'ouverture de IndexedDB'));
    };
  });
}

/**
 * Marque un dialogue comme terminé.
 */
export async function markDialogueCompleted(dialogueId, dialogueTitle) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('completedDialogues', 'readwrite');
    const store = tx.objectStore('completedDialogues');
    const record = {
      id: dialogueId,
      dialogueId,
      dialogueTitle,
      completedAt: new Date().toISOString()
    };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(new Error('Échec de l\'enregistrement'));
  });
}

/**
 * Vérifie si un dialogue est terminé.
 */
export async function isDialogueCompleted(dialogueId) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('completedDialogues', 'readonly');
    const store = tx.objectStore('completedDialogues');
    const req = store.get(dialogueId);
    req.onsuccess = () => resolve(!!req.result);
    req.onerror = () => reject(false);
  });
}

/**
 * Liste tous les dialogues terminés.
 */
export async function getCompletedDialogues() {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('completedDialogues', 'readonly');
    const store = tx.objectStore('completedDialogues');
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject([]);
  });
}

/**
 * Marque un temps comme maîtrisé.
 */
export async function markTenseMastered(tenseId, tenseName) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('masteredTenses', 'readwrite');
    const store = tx.objectStore('masteredTenses');
    const record = {
      id: tenseId,
      tenseId,
      tenseName,
      masteredAt: new Date().toISOString()
    };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(new Error('Échec de l\'enregistrement'));
  });
}

/**
 * Liste tous les temps maîtrisés.
 */
export async function getMasteredTenses() {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('masteredTenses', 'readonly');
    const store = tx.objectStore('masteredTenses');
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject([]);
  });
}

/**
 * Enregistre un exercice réussi.
 */
export async function recordExercise(exerciseId, score, total) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('completedExercises', 'readwrite');
    const store = tx.objectStore('completedExercises');
    const record = {
      id: exerciseId,
      exerciseId,
      score,
      total,
      completedAt: new Date().toISOString()
    };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(new Error('Échec de l\'enregistrement'));
  });
}

/**
 * Calcule le score total d'exercices.
 */
export async function getTotalExerciseScore() {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('completedExercises', 'readonly');
    const store = tx.objectStore('completedExercises');
    const req = store.getAll();
    req.onsuccess = () => {
      const exercises = req.result || [];
      const totalScore = exercises.reduce((sum, ex) => sum + (ex.score || 0), 0);
      resolve(totalScore);
    };
    req.onerror = () => resolve(0);
  });
}

/**
 * Sauvegarde le profil utilisateur.
 */
export async function saveUserProfile(profile) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('userProfile', 'readwrite');
    const store = tx.objectStore('userProfile');
    const record = { id: 'profile', ...profile, updatedAt: new Date().toISOString() };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(new Error('Échec de l\'enregistrement du profil'));
  });
}

/**
 * Charge le profil utilisateur.
 */
export async function loadUserProfile() {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('userProfile', 'readonly');
    const store = tx.objectStore('userProfile');
    const req = store.get('profile');
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => resolve(null);
  });
}

/**
 * Enregistre les points quotidiens (pour le streak).
 */
export async function saveDailyPoints(date, points) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('dailyPoints', 'readwrite');
    const store = tx.objectStore('dailyPoints');
    const record = { date, points, updatedAt: new Date().toISOString() };
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(new Error('Échec de l\'enregistrement des points'));
  });
}

/**
 * Charge les points d'une date donnée.
 */
export async function getDailyPoints(date) {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('dailyPoints', 'readonly');
    const store = tx.objectStore('dailyPoints');
    const req = store.get(date);
    req.onsuccess = () => resolve(req.result ? req.result.points : 0);
    req.onerror = () => resolve(0);
  });
}

/**
 * Fermeture de la base de données (optionnelle).
 */
export function closeDB() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
