package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;

/** Makes friends quickly and studies well with them, but finds it hard to study alone. */
public class SocialButterfly implements Trait {

    @Override
    public double socialGainMultiplier() {
        return GameRules.SOCIAL_BUTTERFLY_SOCIAL;
    }

    @Override
    public double studyMultiplier(ActivityType activity, TimeSlot slot) {
        return switch (activity) {
            case SELF_STUDY -> GameRules.SOCIAL_BUTTERFLY_SELF_STUDY;
            case GROUP_STUDY -> GameRules.SOCIAL_BUTTERFLY_GROUP_STUDY;
            default -> 1.0;
        };
    }
}
