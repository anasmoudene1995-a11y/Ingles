package com.eslfast.app.data

import com.eslfast.app.model.Lesson

/**
 * Données statiques pour les leçons de lecture graduée (niveaux 1 à 6),
 * calquées sur /begin1/ à /begin6/ du site eslfast.com.
 */
object LessonData {

    /** Liste des niveaux disponibles. */
    val LEVELS: List<Int> = listOf(1, 2, 3, 4, 5, 6)

    /** Leçons d'exemple pour le Niveau 1. */
    val LESSONS_LEVEL_1: List<Lesson> = listOf(
        Lesson(
            id = "b1001",
            number = 1,
            title = "Morning",
            level = 1,
            text = """He wakes up. He sees the sun rise. He brushes his teeth. His teeth are white. He puts on his clothes. His shirt is blue. His shoes are yellow. His pants are brown. He goes downstairs. He gets a bowl. He pours milk and cereal. He eats. He gets the newspaper. He reads.""",
            vocabularyUrl = "https://www.eslfast.com/begin1/w1/w1001.htm"
        ),
        Lesson(
            id = "b1002",
            number = 2,
            title = "First Day of School",
            level = 1,
            text = """Today is the first day of school. She is nervous. She puts on her new clothes. She eats breakfast. Her mom drives her to school. She meets her teacher. She makes new friends. She is happy.""",
            vocabularyUrl = "https://www.eslfast.com/begin1/w1/w1002.htm"
        ),
        Lesson(
            id = "b1003",
            number = 3,
            title = "Water on the Floor",
            level = 1,
            text = """There is water on the floor. He gets a mop. He mops the floor. The floor is dry now. He is happy. He goes to watch TV.""",
            vocabularyUrl = "https://www.eslfast.com/begin1/w1/w1003.htm"
        ),
        Lesson(
            id = "b1004",
            number = 4,
            title = "Babysitting",
            level = 1,
            text = """She is babysitting. The baby is crying. She gives the baby a toy. The baby stops crying. She plays with the baby. The parents come home. They pay her.""",
            vocabularyUrl = "https://www.eslfast.com/begin1/w1/w1004.htm"
        ),
        Lesson(
            id = "b1005",
            number = 5,
            title = "A Doctor",
            level = 1,
            text = """He goes to the doctor. The doctor looks at his throat. The doctor gives him medicine. He takes the medicine. He feels better soon.""",
            vocabularyUrl = "https://www.eslfast.com/begin1/w1/w1005.htm"
        )
    )

    /**
     * Retourne les leçons d'un niveau donné.
     */
    fun getLessonsForLevel(level: Int): List<Lesson> {
        return when (level) {
            1 -> LESSONS_LEVEL_1
            else -> emptyList()
        }
    }
}
