package com.eslfast.app.ui

import android.content.Intent
import android.net.Uri
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.eslfast.app.databinding.ItemEssayBinding
import com.eslfast.app.model.Essay

class EssayAdapter(
    private val essays: List<Essay>,
    private val onEssayClick: (Essay) -> Unit
) : RecyclerView.Adapter<EssayAdapter.EssayViewHolder>() {

    class EssayViewHolder(val binding: ItemEssayBinding) :
        RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): EssayViewHolder {
        val binding = ItemEssayBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return EssayViewHolder(binding)
    }

    override fun onBindViewHolder(holder: EssayViewHolder, position: Int) {
        val essay = essays[position]
        val b = holder.binding

        b.textEssayNumber.text = String.format("%02d", essay.number)
        b.textEssayTitle.text = essay.title

        b.root.setOnClickListener {
            // Ouvrir l'essai dans une vue web externe (Chrome Custom Tabs ou navigateur)
            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(essay.url))
            b.root.context.startActivity(intent)
        }
    }

    override fun getItemCount(): Int = essays.size
}
