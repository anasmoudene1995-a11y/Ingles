package com.eslfast.app.model

/**
 * Représente un essai de lecture (section "100 Essays" ou "365 Essays").
 *
 * @param id identifiant de l'essai
 * @param number numéro
 * @param title titre
 * @param url URL de la page source
 */
data class Essay(
    val id: String,
    val number: Int,
    val title: String,
    val url: String
)
