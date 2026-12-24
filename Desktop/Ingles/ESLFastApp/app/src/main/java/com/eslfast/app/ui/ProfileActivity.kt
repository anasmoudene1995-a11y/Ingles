package com.eslfast.app.ui

import android.os.Bundle
import android.widget.Button
import com.eslfast.app.R
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import com.eslfast.app.databinding.ActivityProfileBinding
import com.eslfast.app.data.PointsManager

/**
 * Écran de profil affichant les points et la série quotidienne.
 */
class ProfileActivity : AppCompatActivity() {

    private lateinit var binding: ActivityProfileBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityProfileBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setSupportActionBar(binding.toolbar)
        supportActionBar?.title = getString(R.string.profile_title)
        supportActionBar?.setDisplayHomeAsUpEnabled(true)

        PointsManager.init(this)
        val points = PointsManager.getPoints()
        val streak = PointsManager.getStreak()

        binding.textPoints.text = getString(R.string.profile_points, points)
        binding.textStreak.text = getString(R.string.profile_streak, streak)

        binding.buttonLogout.setOnClickListener {
            PointsManager.resetPoints()
            binding.textPoints.text = getString(R.string.profile_points, 0)
            binding.textStreak.text = getString(R.string.profile_streak, 0)
        }
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressed()
        return true
    }
}
