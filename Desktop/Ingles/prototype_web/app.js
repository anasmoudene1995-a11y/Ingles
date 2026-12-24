// ESL Fast - Prototype Web JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Audio status simulation
    const audioStatus = document.getElementById('audioStatus');
    const audio = document.getElementById('dialogueAudio');

    if (audio && audioStatus) {
        audio.addEventListener('play', function() {
            audioStatus.textContent = 'Lecture en cours';
        });

        audio.addEventListener('pause', function() {
            audioStatus.textContent = 'En pause';
        });

        audio.addEventListener('ended', function() {
            audioStatus.textContent = 'Terminé';
        });

        audio.addEventListener('error', function() {
            audioStatus.textContent = 'Erreur de chargement';
        });
    }

    // Disable disabled cards
    document.querySelectorAll('.card.disabled').forEach(function(card) {
        card.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });
});
