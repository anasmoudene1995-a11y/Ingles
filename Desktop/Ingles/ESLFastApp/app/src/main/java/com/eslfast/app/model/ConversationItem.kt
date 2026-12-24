package com.eslfast.app.model

/**
 * Représente un dialogue individuel (A / B) avec son fichier audio associé.
 *
 * @param id identifiant du dialogue (ex: "dailylife001")
 * @param number numéro dans la catégorie
 * @param title titre du dialogue (ex: "I Live in Pasadena")
 * @param audioUrl chemin ou URL du fichier MP3
 * @param textA texte du personnage A
 * @param textB texte du personnage B
 */
data class ConversationItem(
    val id: String,
    val number: Int,
    val title: String,
    val audioUrl: String,
    val textA: String,
    val textB: String
)
