package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;

/** Works best in the morning and worst at night. */
public class EarlyBird implements Trait {

    @Override
    public double studyMultiplier(ActivityType activity, TimeSlot slot) {
        return switch (slot) {
            case MORNING -> GameRules.BEST_TIME_OF_DAY;
            case NIGHT -> GameRules.WORST_TIME_OF_DAY;
            default -> 1.0;
        };
    }
}
