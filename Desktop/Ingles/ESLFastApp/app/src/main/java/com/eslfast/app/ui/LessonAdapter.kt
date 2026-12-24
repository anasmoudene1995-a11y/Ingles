package com.eslfast.app.ui

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.eslfast.app.databinding.ItemLevelBinding
import com.eslfast.app.model.Lesson

class LessonAdapter(
    private val level: Int,
    private val lessons: List<Lesson>,
    private val onLessonClick: (Lesson) -> Unit
) : RecyclerView.Adapter<LessonAdapter.LessonViewHolder>() {

    class LessonViewHolder(val binding: ItemLevelBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): LessonViewHolder {
        val binding = ItemLevelBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return LessonViewHolder(binding)
    }

    override fun onBindViewHolder(holder: LessonViewHolder, position: Int) {
        val lesson = lessons[position]
        val b = holder.binding

        b.textLevelNumber.text = "Leçon ${lesson.number}"
        b.textLessonCount.text = lesson.title

        b.root.setOnClickListener { onLessonClick(lesson) }
    }

    override fun getItemCount(): Int = lessons.size
}
