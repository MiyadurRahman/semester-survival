package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;

/** Works best at night and worst in the morning. */
public class NightOwl implements Trait {

    @Override
    public double studyMultiplier(ActivityType activity, TimeSlot slot) {
        return switch (slot) {
            case NIGHT -> GameRules.BEST_TIME_OF_DAY;
            case MORNING -> GameRules.WORST_TIME_OF_DAY;
            default -> 1.0;
        };
    }
}
