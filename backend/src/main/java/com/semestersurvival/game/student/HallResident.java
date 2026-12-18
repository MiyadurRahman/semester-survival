package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.TimeSlot;

/** Lives in a university hall, with a reading room for studying at night. */
public class HallResident extends LivingSituation {

    @Override
    public int startingMoney() {
        return GameRules.HALL_STARTING_MONEY;
    }

    @Override
    public double studyMultiplier(TimeSlot slot) {
        return slot == TimeSlot.NIGHT ? GameRules.HALL_NIGHT_STUDY : 1.0;
    }
}
