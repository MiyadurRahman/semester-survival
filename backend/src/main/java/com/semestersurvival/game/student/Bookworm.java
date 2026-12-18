package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;

/** Learns more when studying alone, but makes friends slowly. */
public class Bookworm implements Trait {

    @Override
    public double socialGainMultiplier() {
        return GameRules.BOOKWORM_SOCIAL;
    }

    @Override
    public double studyMultiplier(ActivityType activity, TimeSlot slot) {
        return activity == ActivityType.SELF_STUDY ? GameRules.BOOKWORM_SELF_STUDY : 1.0;
    }
}
