package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Starts a little tired from teaching. The tuition job itself comes with the activities. */
public class TuitionPro implements Trait {

    @Override
    public int startingEnergy() {
        return GameRules.TUITION_PRO_STARTING_ENERGY;
    }
}
