package com.eslfast.app.ui

import android.media.MediaPlayer
import com.eslfast.app.R
import android.os.Bundle
import android.view.View
import android.widget.Button
import android.widget.ProgressBar
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.eslfast.app.databinding.ActivityConversationDetailBinding
import java.io.IOException

/**
 * Affiche le détail d'un dialogue avec :
 * - Le titre et numéro
 * - Le texte des personnages A et B
 * - Un bouton de lecture audio (streaming depuis le site eslfast.com)
 */
class ConversationDetailActivity : AppCompatActivity() {

    private lateinit var binding: ActivityConversationDetailBinding
    private lateinit var mediaPlayer: MediaPlayer
    private var isPlaying = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityConversationDetailBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val dialogId = intent.getStringExtra("dialog_id") ?: ""
        val dialogNumber = intent.getIntExtra("dialog_number", 0)
        val dialogTitle = intent.getStringExtra("dialog_title") ?: ""
        val audioUrl = intent.getStringExtra("dialog_audio_url") ?: ""
        val textA = intent.getStringExtra("dialog_text_a") ?: ""
        val textB = intent.getStringExtra("dialog_text_b") ?: ""

        setSupportActionBar(binding.toolbar)
        supportActionBar?.title = dialogTitle
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        binding.textDialogNumber.text = "Dialogue $dialogNumber"
        binding.textDialogTitle.text = dialogTitle

        // Construire le texte du dialogue avec les étiquettes A / B
        val dialogueText = buildString {
            append("A: $textA\n\n")
            append("B: $textB\n\n")
        }
        binding.textDialogContent.text = dialogueText

        // Initialiser le lecteur audio
        mediaPlayer = MediaPlayer()
        mediaPlayer.setAudioAttributes(
            android.media.AudioAttributes.Builder()
                .setContentType(android.media.AudioAttributes.CONTENT_TYPE_MUSIC)
                .setUsage(android.media.AudioAttributes.USAGE_MEDIA)
                .build()
        )

        val btnPlay: Button = binding.buttonPlay
        val progress: ProgressBar = binding.progressAudio
        val status: TextView = binding.textAudioStatus

        btnPlay.setOnClickListener {
            if (isPlaying) {
                pauseAudio(btnPlay, progress, status)
            } else {
                playAudio(audioUrl, btnPlay, progress, status)
            }
        }

        binding.buttonMenu.setOnClickListener {
            onBackPressed()
        }
    }

    private fun playAudio(url: String, btn: Button, progress: ProgressBar, status: TextView) {
        btn.text = "Chargement…"
        btn.isEnabled = false
        progress.visibility = View.VISIBLE
        status.text = getString(R.string.audio_loading)

        mediaPlayer.reset()
        mediaPlayer.setDataSource(url)
        mediaPlayer.prepareAsync()

        mediaPlayer.setOnPreparedListener { mp ->
            mp.start()
            isPlaying = true
            btn.text = "Pause"
            btn.isEnabled = true
            progress.visibility = View.GONE
            status.text = "Lecture en cours"
        }

        mediaPlayer.setOnErrorListener { _, _, _ ->
            btn.text = "Réessayer"
            btn.isEnabled = true
            progress.visibility = View.GONE
            status.text = "Erreur de lecture"
            Toast.makeText(this, getString(R.string.error_network), Toast.LENGTH_LONG).show()
            false
        }

        mediaPlayer.setOnCompletionListener { mp ->
            isPlaying = false
            btn.text = "Rejouer"
            btn.isEnabled = true
            progress.visibility = View.GONE
            status.text = "Terminé"
        }
    }

    private fun pauseAudio(btn: Button, progress: ProgressBar, status: TextView) {
        mediaPlayer.pause()
        isPlaying = false
        btn.text = "Reprendre"
        status.text = "En pause"
    }

    override fun onPause() {
        super.onPause()
        if (mediaPlayer.isPlaying) {
            mediaPlayer.pause()
            isPlaying = false
        }
    }

    override fun onResume() {
        super.onResume()
        // Ne pas reprendre automatiquement, laisser l'utilisateur choisir
    }

    override fun onDestroy() {
        super.onDestroy()
        mediaPlayer.release()
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
