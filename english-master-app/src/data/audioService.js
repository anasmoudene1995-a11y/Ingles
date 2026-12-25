/**
 * Service audio pour lire les fichiers MP3 locaux.
 * Les fichiers audio doivent être placés dans src/assets/audio/ pour respecter les droits d'auteur.
 * Ce service gère la lecture, la pause, le volume et le préchargement.
 */

let currentAudio = null;
let currentAudioId = null;
let volume = 0.8;

/**
 * Joue un fichier audio local.
 * @param {string} audioFile - Chemin relatif vers le fichier MP3 (ex: "beginners/dailylife/dailylife001.mp3")
 * @param {string} audioId - Identifiant unique du dialogue
 * @returns {Promise<HTMLAudioElement>}
 */
export function playAudio(audioFile, audioId) {
  return new Promise((resolve, reject) => {
    // Arrêter l'audio en cours
    stopAudio();

    const audio = new Audio();
    const fullPath = `/audio/${audioFile}`;

    audio.src = fullPath;
    audio.volume = volume;
    audio.preload = 'metadata';

    audio.oncanplay = () => {
      audio.play().then(() => {
        currentAudio = audio;
        currentAudioId = audioId;
        resolve(audio);
      }).catch((err) => {
        reject(new Error('Impossible de lire l\'audio : ' + err.message));
      });
    };

    audio.onerror = (err) => {
      reject(new Error('Fichier audio introuvable : ' + fullPath));
    };

    audio.onended = () => {
      currentAudio = null;
      currentAudioId = null;
    };
  });
}

/**
 * Arrête l'audio en cours.
 */
export function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.src = '';
    currentAudio = null;
    currentAudioId = null;
  }
}

/**
 * Met en pause l'audio en cours.
 */
export function pauseAudio() {
  if (currentAudio && !currentAudio.paused) {
    currentAudio.pause();
  }
}

/**
 * Reprend la lecture de l'audio.
 */
export function resumeAudio() {
  if (currentAudio && currentAudio.paused) {
    currentAudio.play();
  }
}

/**
 * Vérifie si un audio est en cours de lecture.
 */
export function isPlaying() {
  return currentAudio && !currentAudio.paused;
}

/**
 * Récupère l'ID de l'audio en cours.
 */
export function getCurrentAudioId() {
  return currentAudioId;
}

/**
 * Définit le volume (0.0 à 1.0).
 */
export function setVolume(newVolume) {
  volume = Math.max(0, Math.min(1, newVolume));
  if (currentAudio) {
    currentAudio.volume = volume;
  }
}

/**
 * Récupère le volume actuel.
 */
export function getVolume() {
  return volume;
}

/**
 * Vérifie si un fichier audio existe localement (tente de le charger).
 * @returns {Promise<boolean>}
 */
export async function audioExists(audioFile) {
  const fullPath = `/audio/${audioFile}`;
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.src = fullPath;
    audio.oncanplay = () => resolve(true);
    audio.onerror = () => resolve(false);
    // Timeout de sécurité
    setTimeout(() => resolve(false), 3000);
  });
}

/**
 * Génère la liste des fichiers audio attendus pour une catégorie.
 * Utile pour vérifier quels fichiers sont manquants localement.
 */
export function getExpectedAudioFiles(dialogues) {
  return dialogues.map(d => ({
    id: d.id,
    title: d.title,
    expectedPath: `/audio/${d.audioFile}`,
    exists: null // À vérifier au chargement
  }));
}
