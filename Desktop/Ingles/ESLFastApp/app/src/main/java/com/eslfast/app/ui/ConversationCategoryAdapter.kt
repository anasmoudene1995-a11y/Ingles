package com.eslfast.app.ui

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.eslfast.app.databinding.ItemConversationCategoryBinding
import com.eslfast.app.model.ConversationCategory

class ConversationCategoryAdapter(
    private val categories: List<ConversationCategory>,
    private val onCategoryClick: (ConversationCategory) -> Unit
) : RecyclerView.Adapter<ConversationCategoryAdapter.CategoryViewHolder>() {

    class CategoryViewHolder(val binding: ItemConversationCategoryBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): CategoryViewHolder {
        val binding = ItemConversationCategoryBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return CategoryViewHolder(binding)
    }

    override fun onBindViewHolder(holder: CategoryViewHolder, position: Int) {
        val category = categories[position]
        val b = holder.binding

        b.textCategoryTitle.text = category.title
        b.textCategoryDescription.text = "${category.conversationCount} conversations"

        b.root.setOnClickListener { onCategoryClick(category) }
    }

    override fun getItemCount(): Int = categories.size
}
