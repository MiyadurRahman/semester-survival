package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Gets stressed less easily. */
public class CalmMind implements Trait {

    @Override
    public double stressGainMultiplier() {
        return GameRules.CALM_MIND_STRESS;
    }
}
