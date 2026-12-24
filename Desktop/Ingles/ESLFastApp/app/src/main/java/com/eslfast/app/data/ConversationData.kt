package com.eslfast.app.data

import com.eslfast.app.model.ConversationCategory
import com.eslfast.app.model.ConversationItem

/**
 * Source de données statique (mock) basée sur la structure du site eslfast.com.
 * Dans une étape ultérieure, ces données pourront être chargées depuis un JSON distant
 * ou une base de données locale (Room).
 */
object ConversationData {

    /** Liste des catégories de conversations disponibles (fac-similé du site). */
    val CATEGORIES: List<ConversationCategory> = listOf(
        ConversationCategory(
            id = "dailylife",
            title = "Daily Life (Part One)",
            description = "Conversations sur la vie quotidienne pour débutants",
            conversationCount = 77,
            audioFolder = "dailylife"
        ),
        ConversationCategory(
            id = "dailylife2",
            title = "Daily Life (Part Two)",
            description = "Suite des conversations sur la vie quotidienne",
            conversationCount = 30,
            audioFolder = "dailylife2"
        ),
        ConversationCategory(
            id = "schoollife",
            title = "School Life",
            description = "Conversations sur la vie scolaire",
            conversationCount = 15,
            audioFolder = "schoollife"
        ),
        ConversationCategory(
            id = "transportation",
            title = "Transportation",
            description = "Conversations sur les transports et la voiture",
            conversationCount = 21,
            audioFolder = "transportation"
        ),
        ConversationCategory(
            id = "entertainment",
            title = "Entertainment",
            description = "Conversations sur le cinéma, la musique, les jeux",
            conversationCount = 20,
            audioFolder = "entertainment"
        ),
        ConversationCategory(
            id = "dating",
            title = "Dating",
            description = "Conversations sur les rencontres et l'amour",
            conversationCount = 13,
            audioFolder = "dating"
        ),
        ConversationCategory(
            id = "restaurant",
            title = "Eating Out",
            description = "Conversations au restaurant",
            conversationCount = 10,
            audioFolder = "restaurant"
        ),
        ConversationCategory(
            id = "sports",
            title = "Sports",
            description = "Conversations sur le sport",
            conversationCount = 12,
            audioFolder = "sports"
        ),
        ConversationCategory(
            id = "safety",
            title = "Safety",
            description = "Conversations sur la sécurité",
            conversationCount = 8,
            audioFolder = "safety"
        ),
        ConversationCategory(
            id = "travel",
            title = "Travel",
            description = "Conversations sur les voyages",
            conversationCount = 10,
            audioFolder = "travel"
        ),
        ConversationCategory(
            id = "jobs",
            title = "Jobs",
            description = "Conversations sur le travail",
            conversationCount = 10,
            audioFolder = "jobs"
        ),
        ConversationCategory(
            id = "food",
            title = "Food",
            description = "Conversations sur la nourriture",
            conversationCount = 10,
            audioFolder = "food"
        ),
        ConversationCategory(
            id = "shopping",
            title = "Shopping",
            description = "Conversations sur les achats",
            conversationCount = 10,
            audioFolder = "shopping"
        ),
        ConversationCategory(
            id = "housing",
            title = "Housing",
            description = "Conversations sur le logement",
            conversationCount = 10,
            audioFolder = "housing"
        ),
        ConversationCategory(
            id = "health",
            title = "Health",
            description = "Conversations sur la santé",
            conversationCount = 10,
            audioFolder = "health"
        )
    )

    /** Exemple de dialogues pour la catégorie Daily Life. */
    val DIALOGS_DAILYLIFE: List<ConversationItem> = listOf(
        ConversationItem(
            id = "dailylife001",
            number = 1,
            title = "I Live in Pasadena",
            audioUrl = "https://www.eslfast.com/easydialogs/audio/dailylife001.mp3",
            textA = "Where do you live?",
            textB = "I live in Pasadena."
        ),
        ConversationItem(
            id = "dailylife002",
            number = 2,
            title = "I Have a Honda",
            audioUrl = "https://www.eslfast.com/easydialogs/audio/dailylife002.mp3",
            textA = "What kind of car do you have?",
            textB = "I have a Honda."
        ),
        ConversationItem(
            id = "dailylife003",
            number = 3,
            title = "Do You Have a Girlfriend?",
            audioUrl = "https://www.eslfast.com/easydialogs/audio/dailylife003.mp3",
            textA = "Do you have a girlfriend?",
            textB = "No, I don't have a girlfriend."
        ),
        ConversationItem(
            id = "dailylife004",
            number = 4,
            title = "Walking the Dog",
            audioUrl = "https://www.eslfast.com/easydialogs/audio/dailylife004.mp3",
            textA = "Are you walking your dog?",
            textB = "Yes, I am walking my dog."
        ),
        ConversationItem(
            id = "dailylife005",
            number = 5,
            title = "Borrowing Money",
            audioUrl = "https://www.eslfast.com/easydialogs/audio/dailylife005.mp3",
            textA = "Can I borrow some money?",
            textB = "How much do you need?"
        )
    )

    /**
     * Retourne les dialogues d'une catégorie donnée.
     * Pour l'instant, seul Daily Life est implémenté en dur ; les autres renvoient une liste vide.
     */
    fun getDialogsForCategory(categoryId: String): List<ConversationItem> {
        return when (categoryId) {
            "dailylife" -> DIALOGS_DAILYLIFE
            else -> emptyList()
        }
    }
}
