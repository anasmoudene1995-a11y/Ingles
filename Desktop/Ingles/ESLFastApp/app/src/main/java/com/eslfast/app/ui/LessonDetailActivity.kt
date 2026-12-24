package com.eslfast.app.ui

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Button
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.eslfast.app.data.PointsManager
import com.eslfast.app.databinding.ActivityLessonDetailBinding

/**
 * Affiche le détail d'une leçon de lecture avec les outils du site eslfast.com :
 * Vocabulaire, Cloze, Phrases, Dictée.
 */
class LessonDetailActivity : AppCompatActivity() {

    private lateinit var binding: ActivityLessonDetailBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityLessonDetailBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val lessonNumber = intent.getIntExtra("lesson_number", 0)
        val lessonTitle = intent.getStringExtra("lesson_title") ?: ""
        val lessonText = intent.getStringExtra("lesson_text") ?: ""
        val vocabUrl = intent.getStringExtra("lesson_vocab_url") ?: ""

        setSupportActionBar(binding.toolbar)
        supportActionBar?.title = lessonTitle
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        binding.textLessonNumber.text = "Leçon $lessonNumber"
        binding.textLessonTitle.text = lessonTitle
        binding.textLessonContent.text = lessonText

        // Bouton Vocabulaire → ouvre l'URL du vocabulaire
        binding.buttonVocabulary.setOnClickListener {
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(vocabUrl))
            startActivity(intent)
        }

        // Bouton Cloze → placeholder (exercice à remplir)
        binding.buttonCloze.setOnClickListener {
            Toast.makeText(this, "Exercice Cloze bientôt disponible", Toast.LENGTH_SHORT).show()
        }

        // Bouton Phrases → placeholder
        binding.buttonSentences.setOnClickListener {
            Toast.makeText(this, "Exercice Phrases bientôt disponible", Toast.LENGTH_SHORT).show()
        }

        // Bouton Dictée → placeholder
        binding.buttonDictation.setOnClickListener {
            Toast.makeText(this, "Exercice Dictée bientôt disponible", Toast.LENGTH_SHORT).show()
        }

        // Ajouter des points quand l'utilisateur ouvre une leçon
        PointsManager.init(this)
        PointsManager.addPoints(5)
        PointsManager.incrementStreak()

        binding.buttonMenu.setOnClickListener {
            onBackPressed()
        }
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
