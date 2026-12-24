package com.eslfast.app

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import com.eslfast.app.databinding.ActivityMainBinding
import com.eslfast.app.ui.ConversationsActivity
import com.eslfast.app.ui.EssaysActivity
import com.eslfast.app.ui.LessonsActivity
import com.eslfast.app.ui.ProfileActivity

/**
 * Écran d'accueil de l'application.
 * Affiche quatre boutons principaux pour naviguer vers les grandes sections de l'app.
 */
class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // Clic sur "Conversations faciles"
        binding.buttonConversations.setOnClickListener {
            val intent = Intent(this, ConversationsActivity::class.java)
            startActivity(intent)
        }

        // Clic sur "Niveaux 1 à 6"
        binding.buttonLessons.setOnClickListener {
            val intent = Intent(this, LessonsActivity::class.java)
            startActivity(intent)
        }

        // Clic sur "Essais et lecture"
        binding.buttonEssays.setOnClickListener {
            val intent = Intent(this, EssaysActivity::class.java)
            startActivity(intent)
        }

        // Clic sur "Mon compte et points"
        binding.buttonProfile.setOnClickListener {
            val intent = Intent(this, ProfileActivity::class.java)
            startActivity(intent)
        }
    }
}
