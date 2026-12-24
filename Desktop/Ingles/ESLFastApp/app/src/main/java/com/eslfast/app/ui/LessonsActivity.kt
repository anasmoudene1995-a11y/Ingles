package com.eslfast.app.ui

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.eslfast.app.databinding.ActivityLessonsBinding
import com.eslfast.app.data.LessonData

/**
 * Affiche la liste des niveaux 1 à 6 (calqué sur /begin1/ à /begin6/).
 */
class LessonsActivity : AppCompatActivity() {

    private lateinit var binding: ActivityLessonsBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityLessonsBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        binding.recyclerLevels.layoutManager = LinearLayoutManager(this)
        val adapter = LessonAdapter(
            level = 0,
            lessons = LessonData.LESSONS_LEVEL_1,
            onLessonClick = { lesson ->
                val intent = Intent(this, LessonDetailActivity::class.java)
                intent.putExtra("lesson_id", lesson.id)
                intent.putExtra("lesson_number", lesson.number)
                intent.putExtra("lesson_title", lesson.title)
                intent.putExtra("lesson_level", lesson.level)
                intent.putExtra("lesson_text", lesson.text)
                intent.putExtra("lesson_vocab_url", lesson.vocabularyUrl)
                startActivity(intent)
            }
        )
        binding.recyclerLevels.adapter = adapter
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
