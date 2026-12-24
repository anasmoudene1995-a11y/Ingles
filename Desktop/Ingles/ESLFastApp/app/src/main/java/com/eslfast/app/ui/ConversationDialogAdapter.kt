package com.eslfast.app.ui

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.eslfast.app.databinding.ItemConversationDialogBinding
import com.eslfast.app.model.ConversationItem

class ConversationDialogAdapter(
    private val dialogs: List<ConversationItem>,
    private val onDialogClick: (ConversationItem) -> Unit
) : RecyclerView.Adapter<ConversationDialogAdapter.DialogViewHolder>() {

    class DialogViewHolder(val binding: ItemConversationDialogBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): DialogViewHolder {
        val binding = ItemConversationDialogBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return DialogViewHolder(binding)
    }

    override fun onBindViewHolder(holder: DialogViewHolder, position: Int) {
        val dialog = dialogs[position]
        val b = holder.binding

        b.textDialogNumber.text = String.format("%02d", dialog.number)
        b.textDialogTitle.text = dialog.title

        b.root.setOnClickListener { onDialogClick(dialog) }
    }

    override fun getItemCount(): Int = dialogs.size
}
