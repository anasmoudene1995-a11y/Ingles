package com.eslfast.app.data

import android.content.Context
import android.content.SharedPreferences

/**
 * Gestionnaire simple de points et de série quotidienne,
 * inspiré du "Points-Based Reward System" d'ESL Fast.
 * Les données sont stockées localement via SharedPreferences.
 */
object PointsManager {

    private const val PREFS_NAME = "eslfast_prefs"
    private const val KEY_POINTS = "points"
    private const val KEY_STREAK = "streak"
    private const val KEY_LAST_STUDY_DATE = "last_study_date"

    private var prefs: SharedPreferences? = null

    fun init(context: Context) {
        prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
    }

    private fun getPrefs(): SharedPreferences {
        return prefs!!
    }

    fun getPoints(): Int = getPrefs().getInt(KEY_POINTS, 0)

    fun getStreak(): Int = getPrefs().getInt(KEY_STREAK, 0)

    fun addPoints(points: Int) {
        val current = getPoints()
        getPrefs().edit().putInt(KEY_POINTS, current + points).apply()
    }

    fun incrementStreak() {
        val current = getStreak()
        getPrefs().edit().putInt(KEY_STREAK, current + 1).apply()
    }

    fun resetPoints() {
        getPrefs().edit().putInt(KEY_POINTS, 0).putInt(KEY_STREAK, 0).apply()
    }
}
