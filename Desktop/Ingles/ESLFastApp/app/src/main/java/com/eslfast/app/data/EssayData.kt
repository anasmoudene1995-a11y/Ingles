package com.eslfast.app.data

import com.eslfast.app.model.Essay

/**
 * Données statiques pour les essais de lecture (section "100 Essays" et "365 Essays")
 * du site eslfast.com.
 */
object EssayData {

    /** Liste d'essais d'exemple. */
    val ESSAYS: List<Essay> = listOf(
        Essay(id = "e001", number = 1, title = "A Social Media Fast", url = "https://www.eslfast.com/essays/e/essay001.htm"),
        Essay(id = "e002", number = 2, title = "The Parade", url = "https://www.eslfast.com/essays/e/essay002.htm"),
        Essay(id = "e003", number = 3, title = "The Queen Mary", url = "https://www.eslfast.com/essays/e/essay003.htm"),
        Essay(id = "e004", number = 4, title = "A Garage Band", url = "https://www.eslfast.com/essays/e/essay004.htm"),
        Essay(id = "e005", number = 5, title = "Memorial Day and Veterans Day", url = "https://www.eslfast.com/essays/e/essay005.htm"),
        Essay(id = "e006", number = 6, title = "The Challenger Disaster", url = "https://www.eslfast.com/essays/e/essay006.htm"),
        Essay(id = "e007", number = 7, title = "Marching for Safer Streets", url = "https://www.eslfast.com/essays/e/essay007.htm"),
        Essay(id = "e008", number = 8, title = "Amber Alert", url = "https://www.eslfast.com/essays/e/essay008.htm"),
        Essay(id = "e009", number = 9, title = "Childhood Friends", url = "https://www.eslfast.com/essays/e/essay009.htm"),
        Essay(id = "e010", number = 10, title = "Board Game Night", url = "https://www.eslfast.com/essays/e/essay010.htm")
    )
}
