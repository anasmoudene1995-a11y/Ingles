package com.eslfast.app.ui

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.eslfast.app.databinding.ActivityConversationListBinding
import com.eslfast.app.data.ConversationData

/**
 * Affiche la liste des dialogues d'une catégorie sélectionnée.
 * Reçoit l'ID de la catégorie via l'intent.
 */
class ConversationListActivity : AppCompatActivity() {

    private lateinit var binding: ActivityConversationListBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityConversationListBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val categoryId = intent.getStringExtra("category_id") ?: "dailylife"
        val categoryTitle = intent.getStringExtra("category_title") ?: "Dialogues"

        setSupportActionBar(binding.toolbar)
        supportActionBar?.title = categoryTitle
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        // Charger les dialogues de la catégorie
        val dialogs = ConversationData.getDialogsForCategory(categoryId)

        binding.recyclerDialogs.layoutManager = LinearLayoutManager(this)
        val adapter = ConversationDialogAdapter(
            dialogs = dialogs,
            onDialogClick = { dialog ->
                val intent = Intent(this, ConversationDetailActivity::class.java)
                intent.putExtra("dialog_id", dialog.id)
                intent.putExtra("dialog_number", dialog.number)
                intent.putExtra("dialog_title", dialog.title)
                intent.putExtra("dialog_audio_url", dialog.audioUrl)
                intent.putExtra("dialog_text_a", dialog.textA)
                intent.putExtra("dialog_text_b", dialog.textB)
                startActivity(intent)
            }
        )
        binding.recyclerDialogs.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
