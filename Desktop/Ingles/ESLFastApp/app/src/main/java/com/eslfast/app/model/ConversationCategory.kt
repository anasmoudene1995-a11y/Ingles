package com.eslfast.app.model

/**
 * Représente une catégorie de conversations (thème), comme sur le site eslfast.com.
 *
 * @param id identifiant unique de la catégorie
 * @param title titre affiché (ex: "Daily Life", "School Life")
 * @param description courte description
 * @param conversationCount nombre de dialogues dans cette catégorie
 * @param audioFolder dossier contenant les fichiers MP3 (ex: "dailylife")
 */
data class ConversationCategory(
    val id: String,
    val title: String,
    val description: String,
    val conversationCount: Int,
    val audioFolder: String
)
