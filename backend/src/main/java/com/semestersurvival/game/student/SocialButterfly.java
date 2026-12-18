package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Makes friends quickly. The study effects come with the activities. */
public class SocialButterfly implements Trait {

    @Override
    public double socialGainMultiplier() {
        return GameRules.SOCIAL_BUTTERFLY_SOCIAL;
    }
}
