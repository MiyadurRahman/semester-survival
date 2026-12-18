package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;

/** Makes friends quickly, but finds it hard to study alone. */
public class SocialButterfly implements Trait {

    @Override
    public double socialGainMultiplier() {
        return GameRules.SOCIAL_BUTTERFLY_SOCIAL;
    }

    @Override
    public double studyMultiplier(ActivityType activity, TimeSlot slot) {
        return activity == ActivityType.SELF_STUDY ? GameRules.SOCIAL_BUTTERFLY_SELF_STUDY : 1.0;
    }
}
