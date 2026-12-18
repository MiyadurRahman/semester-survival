package com.semestersurvival.game.student;

import com.semestersurvival.game.activity.TimeSlot;

/** Where the student lives. Each place gives the semester a different start. */
public abstract class LivingSituation {

    public abstract int startingMoney();

    public double studyMultiplier(TimeSlot slot) {
        return 1.0;
    }
}
