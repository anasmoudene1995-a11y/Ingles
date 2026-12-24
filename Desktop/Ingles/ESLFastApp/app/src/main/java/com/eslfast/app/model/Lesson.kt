package com.eslfast.app.model

/**
 * Représente une leçon de lecture graduée (niveaux 1 à 6 du site eslfast.com).
 *
 * @param id identifiant de la leçon (ex: "b1001")
 * @param number numéro dans le niveau
 * @param title titre de la leçon (ex: "Morning")
 * @param level numéro du niveau (1 à 6)
 * @param text contenu texte de la leçon
 * @param vocabularyUrl lien vers la liste de vocabulaire
 */
data class Lesson(
    val id: String,
    val number: Int,
    val title: String,
    val level: Int,
    val text: String,
    val vocabularyUrl: String? = null
)
