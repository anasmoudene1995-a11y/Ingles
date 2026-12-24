package com.eslfast.app.ui

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.eslfast.app.databinding.ActivityConversationsBinding
import com.eslfast.app.data.ConversationData

/**
 * Affiche la liste des catégories de conversations (Daily Life, School Life, etc.)
 * calquée sur la page /easydialogs/ du site eslfast.com.
 */
class ConversationsActivity : AppCompatActivity() {

    private lateinit var binding: ActivityConversationsBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityConversationsBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        // RecyclerView des catégories
        binding.recyclerCategories.layoutManager = LinearLayoutManager(this)
        val adapter = ConversationCategoryAdapter(
            categories = ConversationData.CATEGORIES,
            onCategoryClick = { category ->
                val intent = Intent(this, ConversationListActivity::class.java)
                intent.putExtra("category_id", category.id)
                intent.putExtra("category_title", category.title)
                startActivity(intent)
            }
        )
        binding.recyclerCategories.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
