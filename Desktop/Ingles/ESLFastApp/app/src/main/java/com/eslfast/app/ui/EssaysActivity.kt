package com.eslfast.app.ui

import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.eslfast.app.databinding.ActivityEssaysBinding
import com.eslfast.app.data.EssayData

/**
 * Affiche la liste des essais de lecture (calqué sur /essays/ et /eslread/).
 */
class EssaysActivity : AppCompatActivity() {

    private lateinit var binding: ActivityEssaysBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityEssaysBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        binding.recyclerEssays.layoutManager = LinearLayoutManager(this)
        val adapter = EssayAdapter(
            essays = EssayData.ESSAYS,
            onEssayClick = { essay ->
                // Ouverture dans le navigateur externe (géré dans l'adaptateur)
            }
        )
        binding.recyclerEssays.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
