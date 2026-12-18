package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Makes friends slowly. The self-study bonus comes with the activities. */
public class Bookworm implements Trait {

    @Override
    public double socialGainMultiplier() {
        return GameRules.BOOKWORM_SOCIAL;
    }
}
